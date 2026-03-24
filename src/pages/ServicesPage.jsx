import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import ServiceSection from "../components/ServiceSection";

export default function ServicesPage() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "services"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // ✅ ONLY ROOT SERVICES
      const root = data.filter((item) => item.parentId === null && item.active);

      console.log("🔥 ROOT SERVICES:", root);

      setServices(root);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      {services.length === 0 ? (
        <p className="text-white text-center">Loading services...</p>
      ) : (
        services.map((item, index) => (
          <ServiceSection key={item.id} data={item} index={index} />
        ))
      )}
    </div>
  );
}
