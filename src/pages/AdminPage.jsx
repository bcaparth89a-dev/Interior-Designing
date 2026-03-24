// // C:\projectms\Samarth\frontend1\src\pages\AdminPage.jsx
// import { useState } from "react";
// import AdminServices from "../components/admin/AdminServices";
// import AddAbout from "../components/admin/AddAbout";

// export default function AdminPage() {
//   const [activeTab, setActiveTab] = useState("services");

//   return (
//     <div className="min-h-screen bg-[#0b0f0f] text-white">
//       {/* 🔥 NAVBAR */}
//       <nav className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur border-b border-gray-800 z-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
//           {/* LOGO */}
//           <h1 className="text-lg sm:text-xl font-bold tracking-wide">
//             NIYAAN'S <span className="text-[#2bb7a6]">ADMIN</span>
//           </h1>

//           {/* TABS */}
//           <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
//             {[
//               { key: "about", label: "Add About" },
//               { key: "services", label: "Add Service" },
//               { key: "customers", label: "Customer Details" },
//               { key: "preview", label: "Live Preview" },
//             ].map((tab) => (
//               <button
//                 key={tab.key}
//                 onClick={() => setActiveTab(tab.key)}
//                 className={`px-4 py-2 rounded-xl transition ${
//                   activeTab === tab.key
//                     ? "bg-[#2bb7a6] text-black"
//                     : "bg-[#111] hover:bg-[#2bb7a6] hover:text-black"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>
//         </div>
//       </nav>

//       {/* 🔥 CONTENT */}
//       <main className="pt-32 px-4 sm:px-6 max-w-7xl mx-auto">
//         {/* ABOUT */}
//         {activeTab === "about" && (
//           <div className="bg-[#111] p-6 rounded-2xl border border-gray-800 shadow-xl">
//             <h2 className="text-xl font-semibold mb-5 text-[#2bb7a6]">
//               ℹ️ Add About Section
//             </h2>
//             <AddAbout />
//           </div>
//         )}

//         {/* SERVICES */}
//         {activeTab === "services" && (
//           <div className="bg-[#111] p-6 rounded-2xl border border-gray-800 shadow-xl">
//             <h2 className="text-xl font-semibold mb-5 text-[#2bb7a6]">
//               📁 Add Service
//             </h2>
//             <AdminServices />
//           </div>
//         )}

//         {/* CUSTOMERS */}
//         {activeTab === "customers" && (
//           <div className="bg-[#111] p-6 rounded-2xl border border-gray-800 shadow-xl">
//             <h2 className="text-xl font-semibold mb-5 text-[#2bb7a6]">
//               👥 Customer Details
//             </h2>

//             <div className="overflow-x-auto">
//               <table className="w-full text-sm text-left">
//                 <thead className="text-gray-400 border-b border-gray-700">
//                   <tr>
//                     <th className="py-2">Name</th>
//                     <th>Email</th>
//                     <th>Message</th>
//                   </tr>
//                 </thead>
//                 <tbody className="text-gray-300">
//                   <tr className="border-b border-gray-800">
//                     <td className="py-2">John Doe</td>
//                     <td>john@email.com</td>
//                     <td>Interested in interior design</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {/* 🔥 LIVE PREVIEW (UPDATED) */}
//         {activeTab === "preview" && (
//           <section className="mt-6">
//             <div className="bg-gradient-to-br from-[#111] to-[#0b0f0f] p-6 rounded-2xl border border-gray-800 shadow-xl">
//               <h2 className="text-[#2bb7a6] text-lg font-semibold mb-6">
//                 🔍 Website Live Preview
//               </h2>

//               {/* 🔥 BOTH DEVICES */}
//               <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
//                 {/* 📱 MOBILE */}
//                 <div className="flex flex-col items-center">
//                   <p className="text-gray-400 text-sm mb-2">Mobile</p>

//                   <div className="relative w-[260px] sm:w-[300px] bg-black rounded-[30px] border-[6px] border-gray-800 shadow-2xl overflow-hidden">
//                     {/* NOTCH */}
//                     <div className="h-5 bg-black flex justify-center items-center">
//                       <div className="w-16 h-1.5 bg-gray-700 rounded-full"></div>
//                     </div>

//                     {/* SCREEN */}
//                     <div className="w-full h-[520px] overflow-hidden">
//                       <iframe
//                         src="/"
//                         title="Mobile Preview"
//                         className="w-full h-full border-none"
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* 💻 LAPTOP */}
//                 <div className="flex flex-col items-center w-full max-w-[900px]">
//                   <p className="text-gray-400 text-sm mb-2">Desktop</p>

//                   <div className="w-full rounded-t-xl overflow-hidden border border-gray-700 shadow-2xl bg-black">
//                     <iframe
//                       src="/"
//                       title="Desktop Preview"
//                       className="w-full h-[450px] sm:h-[500px] border-none"
//                     />
//                   </div>

//                   {/* BASE */}
//                   <div className="w-[90%] h-4 bg-gray-700 rounded-b-xl"></div>
//                   <div className="w-[40%] h-2 bg-gray-600 rounded-b-xl mt-1"></div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         )}
//       </main>
//     </div>
//   );
// }
import { useState } from "react";
import AdminServices from "../components/admin/AdminServices";
import AddAbout from "../components/admin/AddAbout";
import CustomerDetails from "../components/admin/CustomerDetails";
import AddGallery from "../components/admin/AddGallery";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("services");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050808] via-[#0b0f0f] to-black text-white">
      {/* 🔥 NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-b border-gray-800 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide">
            NIYAAN'S <span className="text-[#2bb7a6]">ADMIN</span>
          </h1>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {[
              { key: "about", label: "Add About" },
              { key: "services", label: "Add Service" },
              { key: "gallery", label: "Add Gallery" },
              { key: "customers", label: "Customer Details" },
              { key: "preview", label: "Live Preview" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm transition-all duration-300 shadow-md ${
                  activeTab === tab.key
                    ? "bg-[#2bb7a6] text-black scale-105"
                    : "bg-[#111] hover:bg-[#2bb7a6] hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 🔥 CONTENT */}
      <main className="pt-32 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
        {/* ABOUT */}
        {activeTab === "about" && (
          <div className="bg-[#111]/80 backdrop-blur p-6 rounded-3xl border border-gray-800 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-[#2bb7a6]">
              ℹ️ Add About Section
            </h2>
            <AddAbout />
          </div>
        )}

        {/* SERVICES */}
        {activeTab === "services" && (
          <div className="bg-[#111]/80 backdrop-blur p-6 rounded-3xl border border-gray-800 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-[#2bb7a6]">
              📁 Add Service
            </h2>
            <AdminServices />
          </div>
        )}
        {activeTab === "gallery" && (
          <div className="bg-[#111]/80 backdrop-blur p-6 rounded-3xl border border-gray-800 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-[#2bb7a6]">
              📁 Add Gallery
            </h2>
            <AddGallery />
          </div>
        )}

        {/* CUSTOMERS */}
        {activeTab === "customers" && (
          <div className="bg-[#111]/80 backdrop-blur p-6 rounded-3xl border border-gray-800 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-[#2bb7a6]">
              👥 Customer Details
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <CustomerDetails />
              </table>
            </div>
          </div>
        )}

        {/* 🔥 LIVE PREVIEW */}
        {activeTab === "preview" && (
          <section className="mt-6">
            <div className="bg-gradient-to-br from-[#111] to-black p-4 sm:p-6 rounded-3xl border border-gray-800 shadow-2xl">
              {/* HEADER */}
              <h2 className="text-[#2bb7a6] text-lg sm:text-xl font-semibold mb-6 flex items-center gap-2">
                🔍 Website Live Preview
              </h2>

              {/* CONTAINER */}
              <div className="flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-12">
                {/* 📱 MOBILE PREVIEW (FIXED WIDTH + CENTERED) */}
                <div className="flex flex-col items-center w-full max-w-[360px]">
                  <p className="text-gray-400 text-xs sm:text-sm mb-2">
                    Mobile
                  </p>

                  <div className="relative w-full aspect-[9/18] bg-black rounded-[32px] border-[6px] border-gray-800 shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden">
                    {/* NOTCH */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-2 bg-gray-700 rounded-full z-10"></div>

                    {/* SCREEN */}
                    <iframe
                      src="/"
                      title="Mobile Preview"
                      className="w-full h-full border-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
