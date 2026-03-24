// import { useState } from "react";
// import { db } from "../../firebase";
// import {
//   collection,
//   addDoc,
//   updateDoc,
//   deleteDoc,
//   doc,
// } from "firebase/firestore";
// import { uploadImage } from "../../utils/uploadImage";
// import ServiceTree from "./ServiceTree";

// export default function AddServiceForm({ services = [] }) {
//   const [form, setForm] = useState({
//     title: "",
//     subtitle: "",
//     description: "",
//     images: [],
//     parentId: "",
//     type: "category",
//   });

//   const [loading, setLoading] = useState(false);
//   const [editId, setEditId] = useState(null);

//   // 🔥 IMAGE UPLOAD
//   const handleUpload = async (e) => {
//     const files = Array.from(e.target.files);
//     setLoading(true);

//     let urls = [];
//     for (let file of files) {
//       const url = await uploadImage(file);
//       urls.push(url);
//     }

//     setForm((prev) => ({
//       ...prev,
//       images: [...prev.images, ...urls],
//     }));

//     setLoading(false);
//   };

//   // 🔥 ADD / UPDATE
//   const handleSubmit = async () => {
//     if (!form.title) return alert("Enter title ❌");

//     try {
//       if (editId) {
//         await updateDoc(doc(db, "services", editId), {
//           ...form,
//           parentId: form.parentId || null,
//         });
//         alert("Updated ✅");
//       } else {
//         await addDoc(collection(db, "services"), {
//           ...form,
//           parentId: form.parentId || null,
//           active: true,
//         });
//         alert("Added ✅");
//       }

//       setForm({
//         title: "",
//         subtitle: "",
//         description: "",
//         images: [],
//         parentId: "",
//         type: "category",
//       });

//       setEditId(null);
//     } catch (err) {
//       console.error(err);
//       alert("Error ❌");
//     }
//   };

//   // 🔥 EDIT
//   const handleEdit = (item) => {
//     setForm({
//       title: item.title || "",
//       subtitle: item.subtitle || "",
//       description: item.description || "",
//       images: item.images || [],
//       parentId: item.parentId || "",
//       type: item.type || "category",
//     });

//     setEditId(item.id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // 🔥 DELETE
//   const handleDelete = async (id) => {
//     await deleteDoc(doc(db, "services", id));
//   };

//   return (
//     <div className="space-y-8">
//       {/* 🔥 FORM */}
//       <div className="bg-gradient-to-br from-[#111] to-[#0b0f0f] p-6 rounded-2xl border border-gray-800 shadow-xl">
//         <h2 className="text-xl font-semibold mb-6 text-[#2bb7a6]">
//           {editId ? "✏️ Edit Service" : "➕ Add Service"}
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">
//           {/* LEFT */}
//           <div className="space-y-4">
//             <input
//               placeholder="Title"
//               value={form.title}
//               onChange={(e) => setForm({ ...form, title: e.target.value })}
//               className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-gray-700"
//             />

//             <input
//               placeholder="Subtitle"
//               value={form.subtitle}
//               onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
//               className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-gray-700"
//             />

//             <textarea
//               placeholder="Description"
//               value={form.description}
//               onChange={(e) =>
//                 setForm({ ...form, description: e.target.value })
//               }
//               className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-gray-700 min-h-[120px]"
//             />

//             <div className="grid grid-cols-2 gap-3">
//               <select
//                 value={form.type}
//                 onChange={(e) => setForm({ ...form, type: e.target.value })}
//                 className="p-3 rounded-xl bg-[#1a1a1a] border border-gray-700"
//               >
//                 <option value="category">Category</option>
//                 <option value="product">Product</option>
//               </select>

//               <select
//                 value={form.parentId}
//                 onChange={(e) => setForm({ ...form, parentId: e.target.value })}
//                 className="p-3 rounded-xl bg-[#1a1a1a] border border-gray-700"
//               >
//                 <option value="">Root</option>
//                 {services?.map((s) => (
//                   <option key={s.id} value={s.id}>
//                     {s.title}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <input type="file" multiple onChange={handleUpload} />

//             {loading && <p className="text-yellow-400">Uploading...</p>}

//             <button
//               onClick={handleSubmit}
//               className={`w-full py-3 rounded-xl font-semibold ${
//                 editId ? "bg-yellow-500 text-black" : "bg-[#2bb7a6] text-black"
//               }`}
//             >
//               {editId ? "Update Service" : "Add Service"}
//             </button>
//           </div>

//           {/* PREVIEW */}
//           <div className="bg-[#0b0f0f] border border-gray-800 rounded-xl p-4">
//             <h3 className="text-[#2bb7a6]">{form.title || "Title"}</h3>
//             <h1 className="font-bold">{form.subtitle || "Subtitle"}</h1>
//             <p className="text-gray-400 text-sm">{form.description}</p>

//             <div className="grid grid-cols-3 gap-2 mt-4">
//               {form.images?.map((img, i) => (
//                 <img
//                   key={i}
//                   src={img}
//                   className="h-16 w-full object-cover rounded"
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 🔥 TREE */}
//       <div className="bg-[#111] p-6 rounded-2xl border border-gray-800">
//         <h2 className="text-[#2bb7a6] mb-4">🌳 Service Structure</h2>

//         <ServiceTree
//           data={services || []}
//           onEdit={handleEdit}
//           onDelete={handleDelete}
//         />
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { uploadImage } from "../../utils/uploadImage";
import ServiceTree from "./ServiceTree";

export default function AddServiceForm({ services = [] }) {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    images: [],
    parentId: "",
    type: "category",
  });

  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  // 🔥 IMAGE UPLOAD
  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    setLoading(true);

    let urls = [];
    for (let file of files) {
      const url = await uploadImage(file);
      urls.push(url);
    }

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...urls],
    }));

    setLoading(false);
  };

  // 🔥 ADD / UPDATE
  const handleSubmit = async () => {
    if (!form.title) return alert("Enter title ❌");

    try {
      if (editId) {
        await updateDoc(doc(db, "services", editId), {
          ...form,
          parentId: form.parentId || null,
        });
        alert("Updated ✅");
      } else {
        await addDoc(collection(db, "services"), {
          ...form,
          parentId: form.parentId || null,
          active: true,
        });
        alert("Added ✅");
      }

      setForm({
        title: "",
        subtitle: "",
        description: "",
        images: [],
        parentId: "",
        type: "category",
      });

      setEditId(null);
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }
  };

  // 🔥 EDIT
  const handleEdit = (item) => {
    setForm({
      title: item.title || "",
      subtitle: item.subtitle || "",
      description: item.description || "",
      images: item.images || [],
      parentId: item.parentId || "",
      type: item.type || "category",
    });

    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔥 DELETE
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "services", id));
  };

  return (
    <div className="space-y-10">
      {/* 🔥 FORM SECTION */}
      <div className="bg-gradient-to-br from-[#111] to-[#0b0f0f] p-6 sm:p-8 rounded-3xl border border-gray-800 shadow-2xl">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-[#2bb7a6]">
          {editId ? "✏️ Edit Service" : "➕ Add Service"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 🔥 LEFT FORM */}
          <div className="space-y-4">
            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-gray-700 focus:border-[#2bb7a6] outline-none transition"
            />

            <input
              placeholder="Subtitle"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-gray-700 focus:border-[#2bb7a6]"
            />

            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full p-3 rounded-xl bg-[#1a1a1a] border border-gray-700 min-h-[120px] focus:border-[#2bb7a6]"
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="p-3 rounded-xl bg-[#1a1a1a] border border-gray-700"
              >
                <option value="category">Category</option>
                <option value="product">Product</option>
              </select>

              <select
                value={form.parentId}
                onChange={(e) => setForm({ ...form, parentId: e.target.value })}
                className="p-3 rounded-xl bg-[#1a1a1a] border border-gray-700"
              >
                <option value="">Root</option>
                {services?.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="file"
              multiple
              onChange={handleUpload}
              className="text-sm text-gray-400"
            />

            {loading && (
              <p className="text-yellow-400 animate-pulse text-sm">
                Uploading...
              </p>
            )}

            <button
              onClick={handleSubmit}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                editId
                  ? "bg-yellow-500 text-black hover:scale-105"
                  : "bg-[#2bb7a6] text-black hover:scale-105"
              }`}
            >
              {editId ? "Update Service" : "Add Service"}
            </button>
          </div>

          {/* 🔥 PREVIEW */}
          <div className="bg-[#0b0f0f] border border-gray-800 rounded-2xl p-4 shadow-lg">
            <h3 className="text-[#2bb7a6] text-sm">{form.title || "Title"}</h3>

            <h1 className="text-lg font-bold">{form.subtitle || "Subtitle"}</h1>

            <p className="text-gray-400 text-sm mt-2">
              {form.description || "Description"}
            </p>

            <div className="grid grid-cols-3 gap-2 mt-4">
              {form.images?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-full h-16 sm:h-20 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 TREE SECTION */}
      <div className="bg-[#111]/80 backdrop-blur p-6 rounded-3xl border border-gray-800 shadow-xl">
        <h2 className="text-lg sm:text-xl font-semibold mb-6 text-[#2bb7a6]">
          🌳 Service Structure
        </h2>

        <ServiceTree
          data={services || []}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
