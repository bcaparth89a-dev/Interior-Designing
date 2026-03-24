// import { useEffect, useState } from "react";
// import { db } from "../../firebase";
// import { collection, onSnapshot } from "firebase/firestore";
// import AddServiceForm from "./AddServiceForm";

// export default function AdminServices() {
//   const [services, setServices] = useState([]);

//   useEffect(() => {
//     const unsubscribe = onSnapshot(collection(db, "services"), (snapshot) => {
//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       setServices(data || []); // ✅ SAFE
//     });

//     return () => unsubscribe();
//   }, []);

//   return (
//     <div className="w-full">
//       <AddServiceForm services={services || []} />
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import AddServiceForm from "./AddServiceForm";

export default function AdminServices() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "services"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setServices(data || []);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="w-full space-y-6">
      {/* 🔥 WRAPPER */}
      <div className="bg-[#0b0f0f]/70 backdrop-blur-md p-4 sm:p-6 rounded-3xl border border-gray-800 shadow-2xl transition-all">
        <AddServiceForm services={services || []} />
      </div>
    </div>
  );
}
