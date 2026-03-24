import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import AboutModal from "./AboutModal";

export default function AboutSection({ data, index }) {
  const [open, setOpen] = useState(false);

  // ✅ CHECK LEFT / RIGHT
  const isRight = index % 2 !== 0;

  // ✅ IMAGES
  const images =
    data?.images && data.images.length > 0 ? data.images : [data?.image];

  const [current, setCurrent] = useState(0);

  // 🔥 AUTO SLIDER
  useEffect(() => {
    if (!images || images.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [images]);

  if (!images || !images[0]) return null;

  return (
    <>
      <section className="relative w-full h-screen overflow-hidden flex items-center">
        {/* 🔥 BACKGROUND SLIDER */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${images[current]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </AnimatePresence>
        </div>

        {/* 🔥 OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/80" />

        {/* 🔥 CONTENT WRAPPER */}
        <div
          className={`relative z-10 w-full px-6 sm:px-10 flex ${
            isRight ? "justify-end" : "justify-start"
          }`}
        >
          <div className="max-w-xl">
            {/* ✅ TITLE (NOW BIGGER + BOLD) */}
            <motion.h1
              initial={{ opacity: 0, x: isRight ? 120 : -120 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white mt-4 leading-tight"
            >
              {data.title}
            </motion.h1>

            {/* ✅ SUBTITLE (NOW ITALIC + SMALLER) */}
            <motion.h3
              initial={{ opacity: 0, x: isRight ? 100 : -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-gray-300 italic tracking-wide text-base sm:text-lg mt-4"
            >
              {data.subtitle}
            </motion.h3>

            {/* ✅ SIMPLE UNDERLINED LINK INSTEAD OF BUTTON */}
            <motion.p
              initial={{ opacity: 0, x: isRight ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              onClick={() => setOpen(true)}
              className="mt-6 text-white underline cursor-pointer hover:opacity-80 transition-all duration-300"
            >
              Know More
            </motion.p>
          </div>
        </div>
      </section>

      {/* 🔥 MODAL */}
      {open && <AboutModal data={data} onClose={() => setOpen(false)} />}
    </>
  );
}
