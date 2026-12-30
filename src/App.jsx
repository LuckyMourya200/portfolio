import Header from "./sections/Header";
import ProjectsSection from "./sections/ProjectsSection";
import Experience from "./sections/Experience";
import AboutSection from "./sections/AboutSection";
import ContactUsSection from "./sections/ContactUsSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { Analytics } from "@vercel/analytics/react";

const SectionDivider = () => (
  <div
    aria-hidden="true"
    style={{
      height: "1px",
      width: "100%",
      background: "var(--border-subtle)",
      margin: "0 auto",
    }}
  />
);

function App() {
  return (
    <div style={{ backgroundColor: "var(--bg-primary)" }}>
      <main>
        <Header />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <ContactUsSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <Analytics />
    </div>
  );
}

export default App;
