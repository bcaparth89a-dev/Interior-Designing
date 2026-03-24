import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function ProductModal({ data, onClose }) {
  if (!data) return null;

  const images =
    data?.images && data.images.length > 0 ? data.images : [data.image];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-[999] 
        bg-black/70 backdrop-blur-md 
        flex items-center justify-center 
        px-4
      "
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="
          relative 
          w-full max-w-4xl 
          max-h-[85vh] 
          overflow-y-auto 
          bg-black/90 
          rounded-2xl 
          shadow-2xl
        "
      >
        {/* 🔥 CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="
            absolute top-3 right-4 z-20 
            text-white text-xl 
            hover:scale-110 transition
          "
        >
          ✕
        </button>

        {/* 🔥 IMAGE SLIDER */}
        <div className="relative h-[220px] sm:h-[300px] md:h-[400px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>

        {/* 🔥 CONTENT */}
        <div className="p-5 sm:p-6 text-white text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
            {data.title}
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {data.description || "No description available."}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
