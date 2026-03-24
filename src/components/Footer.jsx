import {
  FaPhoneAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import { useState } from "react";

export default function Footer() {
  const [openWA, setOpenWA] = useState(false);

  // 🔥 QUICK DIAL LINK
  const quickDial =
    "https://www.justdial.com/Surat/NiyaanS-Gallery-Vesu/0261PX261-X261-231112145256-U5Q3_BZDET";

  // 🔥 YOUR LINKS
  const facebook = "https://www.facebook.com/profile.php?id=61568789742377#";
  const linkedin = "https://www.linkedin.com/company/niyaan-s-gallery";
  const instagram =
    "https://www.instagram.com/niyaans_gallery?igsh=MWY3OWt2YTE3OTR2Mw==";

  // 🔥 WHATSAPP NUMBERS
  const phone1 = "919978998694";
  const phone2 = "917600012581";

  const message = "Hello, I want consultation regarding interior design.";

  const getLink = (phone) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <footer className="bg-[#0b0b0b] border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* 🔥 TOP */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* LOGO */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm mt-2">
              Premium Interior Design Studio
            </p>
          </div>

          {/* 🔥 ICONS */}
          <div className="flex gap-4">
            {/* QUICK DIAL */}
            <a
              href={quickDial}
              target="_blank"
              rel="noreferrer"
              className="icon"
            >
              <FaPhoneAlt />
            </a>

            {/* FACEBOOK */}
            <a
              href={facebook}
              target="_blank"
              rel="noreferrer"
              className="icon"
            >
              <FaFacebookF />
            </a>

            {/* INSTAGRAM */}
            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              className="icon"
            >
              <FaInstagram />
            </a>

            {/* LINKEDIN */}
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon"
            >
              <FaLinkedinIn />
            </a>

            {/* WHATSAPP */}
            <button onClick={() => setOpenWA(true)} className="icon">
              <FaWhatsapp />
            </button>
          </div>
        </div>

        {/* 🔥 BOTTOM */}
        <div className="mt-8 text-center text-gray-500 text-sm border-t border-gray-800 pt-6">
          © {new Date().getFullYear()} NIYAAN'S GALLERY. All rights reserved.
        </div>
      </div>

      {/* 🔥 WHATSAPP POPUP */}
      {openWA && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#111] p-6 rounded-2xl shadow-xl w-[90%] max-w-sm text-center">
            <h3 className="text-white text-lg mb-4">Choose WhatsApp Number</h3>

            <div className="flex flex-col gap-3">
              <a
                href={getLink(phone1)}
                target="_blank"
                rel="noreferrer"
                className="wa-btn"
              >
                📞 +91 9978998694
              </a>

              <a
                href={getLink(phone2)}
                target="_blank"
                rel="noreferrer"
                className="wa-btn"
              >
                📞 +91 7600012581
              </a>
            </div>

            <button
              onClick={() => setOpenWA(false)}
              className="mt-5 text-gray-400 hover:text-white text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🔥 STYLES */}
      <style jsx>{`
        .icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 16px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .icon:hover {
          background: #2bb7a6;
          color: black;
          transform: translateY(-4px) scale(1.1);
          box-shadow: 0 6px 20px rgba(43, 183, 166, 0.35);
        }

        .wa-btn {
          background: #2bb7a6;
          color: white;
          padding: 12px;
          border-radius: 10px;
          font-weight: 500;
          transition: 0.3s;
        }

        .wa-btn:hover {
          background: #24a394;
          transform: scale(1.03);
        }
      `}</style>
    </footer>
  );
}
