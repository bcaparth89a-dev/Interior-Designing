import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import ProductModal from "../components/ProductModal";
import AutoSlider from "../components/common/AutoSlider";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchData = async () => {
      try {
        const ref = doc(db, "services", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setData({ id: snap.id, ...snap.data() });
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center text-white">
        Loading...
      </div>
    );
  if (!data)
    return (
      <div className="h-screen flex justify-center items-center text-white">
        Not Found
      </div>
    );

  const images =
    data?.images && data.images.length > 0 ? data.images : [data?.image];

  return (
    <div className="bg-black text-white min-h-screen">
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* ✅ SLIDER */}
        <AutoSlider images={images} />

        <div className="absolute inset-0 bg-black/60" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 bg-white/10 px-4 py-2 rounded"
        >
          Back
        </button>

        <motion.div className="relative text-center z-10">
          <h1 className="text-4xl font-bold">{data.title}</h1>

          <button
            onClick={() => setOpenModal(true)}
            className="mt-6 px-6 py-3 bg-[#2bb7a6] text-black rounded-full"
          >
            Know More
          </button>
        </motion.div>
      </section>

      {openModal && (
        <ProductModal data={data} onClose={() => setOpenModal(false)} />
      )}
    </div>
  );
}
