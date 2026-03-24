import { useState, useEffect } from "react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { uploadImage } from "../../utils/uploadImage";

export default function AddAbout() {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    images: [], // ✅ CHANGED
  });

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const snapshot = await getDocs(collection(db, "About"));
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setList(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 MULTIPLE IMAGE UPLOAD
  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setLoading(true);

    try {
      let urls = [];

      for (let file of files) {
        const url = await uploadImage(file);
        urls.push(url);
      }

      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...urls],
      }));
    } catch {
      alert("Upload failed ❌");
    }

    setLoading(false);
  };

  // 🔥 SUBMIT
  const handleSubmit = async () => {
    try {
      if (!form.title || !form.subtitle || !form.description) {
        return alert("Fill all fields ❌");
      }

      if (editId) {
        await updateDoc(doc(db, "About", editId), {
          ...form,
        });
        alert("Updated Successfully ✅");
      } else {
        await addDoc(collection(db, "About"), {
          ...form,
          active: true,
          order: Date.now(), // ✅ IMPORTANT
        });
        alert("Added Successfully ✅");
      }

      setForm({
        title: "",
        subtitle: "",
        description: "",
        images: [],
      });

      setEditId(null);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }
  };

  // 🔥 DELETE
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "About", id));
    fetchData();
  };

  // 🔥 EDIT
  const handleEdit = (item) => {
    setForm({
      title: item.title || "",
      subtitle: item.subtitle || "",
      description: item.description || "",
      images: item.images || [],
    });

    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔥 REMOVE IMAGE
  const removeImage = (index) => {
    const updated = [...form.images];
    updated.splice(index, 1);
    setForm({ ...form, images: updated });
  };

  return (
    <div className="space-y-10">
      {/* 🔥 FORM */}
      <div className="bg-gradient-to-br from-[#111] to-[#0b0f0f] p-6 sm:p-8 rounded-3xl border border-gray-800 shadow-2xl">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-[#2bb7a6]">
          {editId ? "✏️ Edit About Section" : "➕ Add About Section"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT */}
          <div className="space-y-4">
            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input"
            />

            <input
              placeholder="Subtitle"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="input"
            />

            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="input min-h-[120px]"
            />

            {/* 🔥 MULTIPLE FILE INPUT */}
            <input
              type="file"
              multiple
              onChange={handleImageUpload}
              className="text-gray-400"
            />

            {loading && <p className="text-yellow-400">Uploading...</p>}

            {/* 🔥 IMAGE PREVIEW GRID */}
            <div className="grid grid-cols-3 gap-2">
              {form.images.map((img, i) => (
                <div key={i} className="relative">
                  <img src={img} className="w-full h-20 object-cover rounded" />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-xs px-1 rounded"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-3 bg-[#2bb7a6] text-black rounded-xl font-semibold hover:scale-105"
            >
              {editId ? "Update About" : "Add About"}
            </button>
          </div>

          {/* 🔥 PREVIEW */}
          <div className="bg-[#0b0f0f] rounded-2xl border border-gray-800 p-4">
            {form.images[0] ? (
              <img
                src={form.images[0]}
                className="w-full h-52 object-cover rounded"
              />
            ) : (
              <div className="h-52 flex items-center justify-center text-gray-500">
                Preview
              </div>
            )}

            <h3 className="text-[#2bb7a6] mt-3">{form.title}</h3>
            <h1 className="font-bold">{form.subtitle}</h1>
            <p className="text-gray-400 text-sm">{form.description}</p>
          </div>
        </div>
      </div>

      {/* 🔥 LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((item) => (
          <div key={item.id} className="bg-[#111] rounded-xl overflow-hidden">
            <img src={item.images?.[0]} className="w-full h-40 object-cover" />

            <div className="p-4">
              <h3 className="text-[#2bb7a6]">{item.title}</h3>
              <h1>{item.subtitle}</h1>
              <p className="text-gray-400 text-sm">{item.description}</p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleEdit(item)}
                  className="flex-1 bg-yellow-500 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex-1 bg-red-500 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* STYLE */}
      <style>{`
        .input {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          background: #1a1a1a;
          color: white;
          border: 1px solid #333;
        }
      `}</style>
    </div>
  );
}
