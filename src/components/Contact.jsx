import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    requirement: "",
    budget: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);
  const [showCities, setShowCities] = useState(false);
  const cities = [
    "Ahmedabad",
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Jaipur",
    "Surat",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Bhopal",
    "Patna",
    "Vadodara",
    "Rajkot",
    "Nashik",
    "Agra",
    "Varanasi",
    "Amritsar",
    "Ranchi",
    "Guwahati",
    "Chandigarh",
    "Coimbatore",
    "Mysore",
    "Jodhpur",
    "Udaipur",
    "Dehradun",
    "Noida",
    "Gurgaon",
    "Faridabad",
    "Ghaziabad",
    "Aurangabad",
    "Thane",
    "Kochi",
    "Trivandrum",
    "Madurai",
    "Visakhapatnam",
  ];
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      return alert("Please fill required fields ❌");
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "customerDetails"), {
        ...form,
        createdAt: new Date(),
      });

      alert("Submitted Successfully ✅");

      setForm({
        name: "",
        email: "",
        phone: "",
        location: "",
        requirement: "",
        budget: "",
        agree: false,
      });
    } catch (err) {
      console.error(err);
      alert("Error submitting ❌");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-br from-[#0b0b0b] via-[#111] to-[#1a1a1a] px-4 sm:px-6 py-12 flex items-center justify-center"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* 🔥 MAIN CARD */}
        <div className="grid lg:grid-cols-2 gap-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* 🔥 LEFT SIDE (CONTENT) */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                CONTACT <span className="text-[#2bb7a6]">US</span>
              </h2>

              <p className="text-gray-400 mt-3 text-sm sm:text-base">
                Let’s build something amazing together with premium interior
                designs.
              </p>
            </div>

            {/* 🔥 PHONE */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a href="tel:+919978998694" className="contact-box">
                📞 +91 9978998694
              </a>

              <a href="tel:+917600012581" className="contact-box">
                📞 +91 7600012581
              </a>
            </div>

            {/* 🔥 EXTRA INFO */}
            <div className="text-gray-500 text-sm mt-4">
              We usually respond within 24 hours.
            </div>
          </div>

          {/* 🔥 RIGHT SIDE (FORM) */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              placeholder="Name *"
              className="input"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder="Email ID *"
              className="input"
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              type="text"
              placeholder="Phone Number *"
              className="input"
            />

            <div className="relative md:col-span-2">
              <input
                type="text"
                placeholder="Search City..."
                value={form.location}
                onChange={(e) => {
                  setForm({ ...form, location: e.target.value });
                  setShowCities(true);
                }}
                onFocus={() => setShowCities(true)}
                className="input"
              />

              {showCities && (
                <div className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto bg-white rounded-lg shadow-lg text-black">
                  {cities
                    .filter((city) =>
                      city.toLowerCase().includes(form.location.toLowerCase()),
                    )
                    .map((city, i) => (
                      <div
                        key={i}
                        onClick={() => {
                          setForm({ ...form, location: city });
                          setShowCities(false);
                        }}
                        className="px-4 py-2 hover:bg-[#2bb7a6] hover:text-white cursor-pointer"
                      >
                        {city}
                      </div>
                    ))}
                </div>
              )}
            </div>

            <select
              name="requirement"
              value={form.requirement}
              onChange={handleChange}
              className="input select-black"
            >
              <option value="">Requirement</option>
              <option>Wardrobe</option>
              <option>Interior Design</option>
              <option>Renovation</option>
            </select>

            <select
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className="input select-black"
            >
              <option value="">Budget</option>
              <option>1L - 5L</option>
              <option>5L - 10L</option>
              <option>10L - 20L</option>
            </select>

            {/* CHECKBOX */}
            <div className="md:col-span-2 flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
                className="accent-[#2bb7a6]"
              />
              <p className="text-gray-400 text-sm">
                I accept the terms of use and privacy policy
              </p>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 mt-2 bg-[#2bb7a6] text-white font-semibold py-3 rounded-xl 
              hover:bg-[#24a394] transition-all duration-300 hover:scale-[1.03] 
              shadow-[0_10px_30px_rgba(43,183,166,0.3)]"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>

      {/* 🔥 STYLES */}
      <style jsx>{`
        .input {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          outline: none;
          transition: all 0.3s ease;
        }

        .input::placeholder {
          color: #aaa;
        }

        .input:focus {
          border: 1px solid #2bb7a6;
          box-shadow: 0 0 12px rgba(43, 183, 166, 0.4);
          background: rgba(255, 255, 255, 0.08);
        }

        .select-black option {
          color: black;
        }

        .contact-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 12px 18px;
          border-radius: 12px;
          color: white;
          transition: 0.3s;
          text-decoration: none;
        }

        .contact-box:hover {
          border-color: #2bb7a6;
          transform: translateY(-3px);
          box-shadow: 0 5px 20px rgba(43, 183, 166, 0.2);
        }
      `}</style>
    </section>
  );
}
