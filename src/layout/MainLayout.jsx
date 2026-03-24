import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
export default function MainLayout() {
  return (
    <div className="bg-[#0b0b0b] text-white min-h-screen">
      {/* 🔥 FIXED NAVBAR */}
      <Navbar />

      {/* CONTENT */}
      <main className="pt-20">
        <Outlet />
      </main>
      <section id="contact">
        <Contact />
      </section>
      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}
