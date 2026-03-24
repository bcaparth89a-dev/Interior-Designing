import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 🔥 FETCH
  useEffect(() => {
    const q = query(collection(db, "gallery"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allImages = snapshot.docs.map((doc) => doc.data().image);
      setImages(allImages);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 AUTO SLIDE
  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [images]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-black"
      style={{ height: "100dvh" }} // ✅ FIX for mobile full height
    >
      {/* 🔥 IMAGE */}
      <AnimatePresence mode="wait">
        {images.length > 0 && (
          <motion.img
            key={images[currentIndex]}
            src={images[currentIndex]}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="
              absolute inset-0 
              w-full h-full 
              object-cover 
              md:object-cover 
              sm:object-cover
            "
          />
        )}
      </AnimatePresence>

      {/* 🔥 OVERLAY */}
      <div className="absolute inset-0 bg-black/40" />

      {/* 🔥 CONTENT */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
        <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-bold">
          OUR <span className="text-[#2bb7a6]">GALLERY</span>
        </h2>

        <p className="text-gray-300 italic mt-3 text-sm sm:text-lg md:text-xl">
          Capturing moments that matter
        </p>
      </div>

      {/* 🔥 LEFT BUTTON */}
      <button
        onClick={prevSlide}
        className="
          absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 
          bg-white/10 hover:bg-white/20 backdrop-blur-md 
          p-2 sm:p-3 rounded-full text-white transition
        "
      >
        <ChevronLeft size={24} />
      </button>

      {/* 🔥 RIGHT BUTTON */}
      <button
        onClick={nextSlide}
        className="
          absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 
          bg-white/10 hover:bg-white/20 backdrop-blur-md 
          p-2 sm:p-3 rounded-full text-white transition
        "
      >
        <ChevronRight size={24} />
      </button>
    </section>
  );
}
