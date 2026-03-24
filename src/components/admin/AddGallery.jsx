import { useState, useEffect } from "react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  deleteDoc,
  doc,
  orderBy,
  query,
} from "firebase/firestore";

// 🔥 IMGBB UPLOAD
const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(
    "https://api.imgbb.com/1/upload?key=6de629ba8eb3c75957a363a4d04f78e2",
    {
      method: "POST",
      body: formData,
    },
  );

  const data = await res.json();

  if (data.success) return data.data.url;
  throw new Error("Upload failed");
};

export default function AddGallery() {
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 FETCH IMAGES
  useEffect(() => {
    const q = query(collection(db, "gallery"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setImages(data);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 FILE CHANGE
  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(selected);

    const previewUrls = selected.map((file) => URL.createObjectURL(file));
    setPreview(previewUrls);
  };

  // 🔥 UPLOAD
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (files.length === 0) {
      return alert("Upload at least one image ❌");
    }

    try {
      setLoading(true);

      for (let file of files) {
        const url = await uploadImage(file);

        await addDoc(collection(db, "gallery"), {
          image: url,
          createdAt: serverTimestamp(),
        });
      }

      alert("Uploaded ✅");
      setFiles([]);
      setPreview([]);
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }

    setLoading(false);
  };

  // 🔥 DELETE IMAGE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this image?")) return;

    try {
      await deleteDoc(doc(db, "gallery", id));
    } catch (err) {
      console.error(err);
      alert("Delete failed ❌");
    }
  };

  return (
    <div className="bg-[#0b0f0f] p-4 sm:p-6 rounded-xl border border-gray-800">
      <h2 className="text-white text-xl font-semibold mb-4">Manage Gallery</h2>

      {/* 🔥 UPLOAD FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="w-full text-white"
        />

        {/* 🔥 PREVIEW */}
        {preview.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {preview.map((img, i) => (
              <img
                key={i}
                src={img}
                className="w-full h-28 sm:h-32 object-cover rounded-lg border border-gray-700"
              />
            ))}
          </div>
        )}

        <button
          disabled={loading}
          className="w-full bg-[#2bb7a6] py-2 rounded text-black font-semibold hover:scale-[1.02] transition"
        >
          {loading ? "Uploading..." : "Upload Images"}
        </button>
      </form>

      {/* 🔥 EXISTING IMAGES */}
      <div className="mt-8">
        <h3 className="text-white mb-3">Uploaded Images</h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="relative group rounded-lg overflow-hidden"
            >
              <img
                src={img.image}
                className="w-full h-32 sm:h-40 object-cover"
              />

              {/* 🔥 DELETE BUTTON */}
              <button
                onClick={() => handleDelete(img.id)}
                className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
