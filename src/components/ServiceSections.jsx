import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

import ServiceSection from "./ServiceSection";

export default function ServiceSections() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "services"), orderBy("order", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setServices(data || []);
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      {services.length === 0 ? (
        <p style={{ textAlign: "center", color: "white" }}>
          Loading services...
        </p>
      ) : (
        services
          .filter(
            (item) =>
              item && item.active && (item.image || item.backgroundImage),
          )
          .map((item, index) => (
            <ServiceSection key={item.id} data={item} index={index} />
          ))
      )}
    </>
  );
}
