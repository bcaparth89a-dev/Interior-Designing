import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";

export default function CustomerDetails() {
  const [customers, setCustomers] = useState([]);

  // 🔥 FILTER STATES
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [timeFilter, setTimeFilter] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "customerDetails"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCustomers(data);
      },
    );

    return () => unsubscribe();
  }, []);

  // 🔥 DELETE FUNCTION
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this customer?");
    if (!confirmDelete) return;

    await deleteDoc(doc(db, "customerDetails", id));
  };

  // 🔥 FILTER LOGIC
  const filteredCustomers = customers.filter((c) => {
    const nameMatch = c.name?.toLowerCase().includes(search.toLowerCase());

    const dateMatch = dateFilter
      ? c.createdAt?.toDate?.().toISOString().slice(0, 10) === dateFilter
      : true;

    const timeMatch = timeFilter
      ? c.createdAt?.toDate?.().toTimeString().slice(0, 5) === timeFilter
      : true;

    return nameMatch && dateMatch && timeMatch;
  });

  return (
    <div className="w-full px-3 sm:px-6 py-4">
      {/* 🔥 HEADER */}
      <div className="mb-4 sm:mb-6 space-y-3">
        <h2 className="text-lg sm:text-2xl font-semibold text-white">
          Customer Details
        </h2>

        {/* 🔥 FILTER BAR */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
          />

          {/* DATE */}
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="input-field"
          />

          {/* TIME */}
          <input
            type="time"
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      {/* 🔥 TABLE */}
      <div className="w-full overflow-x-auto rounded-xl border border-gray-800 bg-[#0b0f0f]">
        <table className="min-w-[800px] w-full text-xs sm:text-sm text-left">
          <thead className="bg-[#111] text-gray-400 sticky top-0 z-10">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Requirement</th>
              <th>Budget</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody className="text-gray-300">
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((c) => {
                const dateObj = c.createdAt?.toDate?.();

                return (
                  <tr
                    key={c.id}
                    className="border-b border-gray-800 hover:bg-[#1a1a1a] transition"
                  >
                    <td className="py-3 px-4">{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{c.location}</td>
                    <td>{c.requirement}</td>
                    <td>{c.budget}</td>

                    {/* DATE */}
                    <td className="text-xs">
                      {dateObj ? dateObj.toLocaleString() : "N/A"}
                    </td>

                    {/* DELETE */}
                    <td>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-8 text-gray-500">
                  No Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🔥 STYLE */}
      <style jsx>{`
        .input-field {
          flex: 1;
          padding: 10px 12px;
          border-radius: 6px;
          background: #1a1a1a;
          color: white;
          border: 1px solid #333;
          font-size: 13px;
        }

        .input-field:focus {
          border-color: #2bb7a6;
          outline: none;
        }
      `}</style>
    </div>
  );
}
