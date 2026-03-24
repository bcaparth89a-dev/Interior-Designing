import Home from "../components/Home";
import AboutSections from "../components/AboutSections";
import ServicesPage from "./ServicesPage";
import Contact from "../components/Contact";
import Gallery from "../components/Gallery";

export default function LandingPage() {
  return (
    <>
      <section id="home">
        <Home />
      </section>

      <section id="about">
        <AboutSections />
      </section>

      <section id="gallery">
        <Gallery />
      </section>

      <section id="services">
        <ServicesPage />
      </section>
    </>
  );
}
