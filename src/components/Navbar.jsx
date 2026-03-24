import { useState } from "react";
import Logo from "../assets/LOGO.jpeg"; // adjust path if needed

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpen(false);
  };

  const menu = [
    { name: "HOME", id: "home" },
    { name: "ABOUT US", id: "about" },
    { name: "PRODUCTS", id: "services" },
    { name: "GALLERY", id: "gallery" },
    { name: "CONTACT US", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black border-b border-gray-800">
      {/* 🔥 NAVBAR HEIGHT CONTROL */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* 🔥 LOGO (AUTO HEIGHT FIT) */}
        <div
          onClick={() => scrollToSection("home")}
          className="h-full flex items-center cursor-pointer"
        >
          <img src={Logo} alt="Logo" className="h-full w-auto object-contain" />
        </div>

        {/* 🔥 MENU BUTTON */}
        <div
          onClick={() => setOpen(!open)}
          className="text-white text-2xl cursor-pointer"
        >
          ☰
        </div>
      </div>

      {/* 🔥 MENU */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-64 py-6" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-6">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-white hover:text-[#2bb7a6] transition"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
