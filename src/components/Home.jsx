// C:\projectms\Samarth\frontend1\src\components\Home.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const images = [
    "https://images.unsplash.com/photo-1618220179428-22790b461013",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1617806118233-18e1de247200",
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
  ];

  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const orders = [
    [0, 1, 2, 3],
    [2, 0, 1, 3],
    [1, 2, 3, 0],
  ];

  const currentOrder = orders[step];

  return (
    <section className="min-h-screen flex items-center pt-24">
      <div className="w-full px-4 sm:px-6 py-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div className="space-y-5 text-center md:text-left">
            <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Niyaan's Gallery
              <span className="block text-[#2bb7a6] mt-2">
                Exclusive Interior Designs
              </span>
            </h1>

            <p className="text-gray-400 max-w-md mx-auto md:mx-0 text-sm sm:text-base">
              Welcome to Niyaan's Gallery – where creativity meets luxury.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={() => {
                  const el = document.getElementById("services");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="px-6 py-3 bg-[#2bb7a6] text-black rounded-lg font-semibold hover:scale-105 transition"
              >
                Explore Designs
              </button>
            </div>
          </motion.div>

          <motion.div className="grid grid-cols-2 gap-3">
            {currentOrder.map((index) => (
              <div key={images[index]} className="overflow-hidden rounded-xl">
                <img
                  src={images[index]}
                  className="w-full aspect-[4/3] object-cover hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
