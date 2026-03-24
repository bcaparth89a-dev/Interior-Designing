import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function AboutModal({ data, onClose }) {
  if (!data) return null;

  const images =
    data?.images && data.images.length > 0
      ? data.images
      : [
          data?.image ||
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full relative overflow-hidden flex items-center justify-center"
        >
          {/* 🔥 BACKGROUND IMAGE SLIDER (FULL SCREEN) */}
          <div className="absolute inset-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${images[index]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </AnimatePresence>
          </div>

          {/* 🔥 OVERLAY */}
          <div className="absolute inset-0 bg-black/60" />

          {/* ❌ CLOSE */}
          <button
            onClick={onClose}
            className="absolute top-5 right-6 text-white text-3xl z-20"
          >
            ✕
          </button>

          {/* 🔥 CONTENT */}
          <div className="relative z-10 max-w-3xl text-center px-6 sm:px-10 space-y-5">
            {/* ✅ TITLE (BIG + BOLD) */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
              {data.title}
            </h1>

            {/* ✅ SUBTITLE (ITALIC) */}
            <h3 className="text-gray-300 italic text-lg sm:text-xl">
              {data.subtitle}
            </h3>

            <p className="text-gray-200">{data.description}</p>

            {data.fullDescription && (
              <p className="text-gray-300 leading-relaxed">
                {data.fullDescription}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
