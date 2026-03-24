import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ProductModal from "./ProductModal";
import AutoSlider from "./common/AutoSlider";

export default function ServiceSection({ data, index }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const images =
    data?.images && data.images.length > 0
      ? data.images
      : [data?.image || data?.backgroundImage];

  const isRight = index % 2 !== 0;

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      {/* 🔥 BACKGROUND SLIDER */}
      <AutoSlider images={images} />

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
            leading-tight 
            tracking-tight
          "
        >
          {data.title}
        </h1>

        {/* 🔥 LINK STYLE BUTTONS */}
        <div
          className={`mt-6 flex flex-wrap gap-6 ${
            isRight ? "justify-end" : "justify-start"
          }`}
        >
          {/* EXPLORE */}
          <button
            onClick={() =>
              navigate("/category", { state: { parentId: data.id } })
            }
            className="
              text-white 
              underline 
              underline-offset-4 
              text-sm sm:text-base 
              tracking-wide
              hover:text-[#2bb7a6] 
              transition duration-300
            "
          >
            Explore
          </button>

          {/* ALL INFO */}
          <button
            onClick={() => setSelected(data)}
            className="
              text-white 
              underline 
              underline-offset-4 
              text-sm sm:text-base 
              tracking-wide
              hover:text-[#2bb7a6] 
              transition duration-300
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
}
