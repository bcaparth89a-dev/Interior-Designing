import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { motion } from "framer-motion";
import ProductModal from "../components/ProductModal";
import AutoSlider from "../components/common/AutoSlider";

export default function CategoryPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 FETCH DATA
  useEffect(() => {
    window.scrollTo(0, 0);

    if (!state?.parentId) return;

    const unsubscribe = onSnapshot(collection(db, "services"), (snapshot) => {
      const all = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const filtered = all.filter(
        (item) => item.parentId === state.parentId && item.active !== false,
      );

      setData(filtered);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [state]);

  // ❌ INVALID ACCESS
  if (!state?.parentId) {
    return (
      <div className="bg-black text-white flex items-center justify-center h-screen">
        Invalid Navigation ❌
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-black text-white flex items-center justify-center h-screen">
        <h2 className="animate-pulse text-lg sm:text-xl">
          Loading categories...
        </h2>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-black text-white flex items-center justify-center h-screen">
        No Categories Found ❌
      </div>
    );
  }

  return (
    <div className="bg-black text-white">
      {/* 🔙 BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-20 sm:top-24 left-4 sm:left-6 z-50 
        bg-white/10 backdrop-blur-md 
        px-4 py-2 rounded-lg 
        text-xs sm:text-sm 
        border border-white/20
        hover:bg-white hover:text-black 
        transition-all duration-300 shadow-lg"
      >
        ← Back
      </button>

      {/* 🔥 CATEGORY SECTIONS */}
      {data.map((item, index) => {
        const isRight = index % 2 !== 0;

        return (
          <section
            key={item.id}
            className="relative w-full min-h-screen flex items-center overflow-hidden"
            style={{
              justifyContent: isRight ? "flex-end" : "flex-start",
            }}
          >
            {/* 🔥 BACKGROUND */}
            <AutoSlider images={item.images || [item.image]} />

            {/* 🔥 OVERLAY */}
            <div className="absolute inset-0 bg-black/50" />

            {/* 🔥 CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: isRight ? 120 : -120 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className={`relative z-10 max-w-2xl w-full px-6 sm:px-12 ${
                isRight ? "ml-auto text-right" : "mr-auto text-left"
              }`}
            >
              {/* 🔥 TITLE */}
              <h1
                className="
                  text-white 
                  text-4xl sm:text-6xl md:text-7xl 
                  font-extrabold 
                  tracking-tight 
                  leading-tight
                "
              >
                {item.title}
              </h1>

              {/* 🔥 LINK STYLE BUTTONS */}
              <div
                className={`mt-6 flex gap-8 ${
                  isRight ? "justify-end" : "justify-start"
                }`}
              >
                {/* EXPLORE */}
                <button
                  onClick={() =>
                    item.type === "product"
                      ? navigate(`/product/${item.id}`)
                      : navigate("/category", {
                          state: { parentId: item.id },
                        })
                  }
                  className="
                    text-white 
                    text-sm sm:text-base 
                    relative 
                    after:content-[''] 
                    after:absolute 
                    after:left-0 
                    after:-bottom-1 
                    after:h-[1px] 
                    after:w-full 
                    after:bg-white 
                    hover:after:bg-[#2bb7a6]
                    transition-all duration-300
                  "
                >
                  Explore
                </button>

                {/* ALL INFO */}
                <button
                  onClick={() => setSelected((prev) => (prev ? null : item))}
                  className="
                    text-white 
                    text-sm sm:text-base 
                    relative 
                    after:content-[''] 
                    after:absolute 
                    after:left-0 
                    after:-bottom-1 
                    after:h-[1px] 
                    after:w-full 
                    after:bg-white 
                    hover:after:bg-[#2bb7a6]
                    transition-all duration-300
                  "
                >
                  All Info
                </button>
              </div>
            </motion.div>

            {/* 🔥 MODAL */}
            {selected && (
              <ProductModal data={selected} onClose={() => setSelected(null)} />
            )}
          </section>
        );
      })}
    </div>
  );
}
