import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function AutoSlider({ images = [] }) {
  const validImages =
    images && images.length > 0
      ? images
      : ["https://images.unsplash.com/photo-1505691938895-1758d7feb511"];

  const [index, setIndex] = useState(0);

  // ✅ AUTO ONLY IF MULTIPLE
  useEffect(() => {
    if (validImages.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % validImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [validImages.length]);

  return (
    <div className="absolute inset-0">
      {validImages.length > 1 ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${validImages[index]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </AnimatePresence>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${validImages[0]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}
    </div>
  );
}
