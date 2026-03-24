import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

import AboutSection from "./AboutSection";

export default function AboutSections() {
  const [abouts, setAbouts] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "About"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setAbouts(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      {abouts.map((item, index) =>
        item.active !== false ? (
          <AboutSection key={item.id} data={item} index={index} />
        ) : null,
      )}
    </>
  );
}
