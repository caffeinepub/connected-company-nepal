import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import About from "./components/About";
import Careers from "./components/Careers";
import CaseStudies from "./components/CaseStudies";
import Clients from "./components/Clients";
import Contact from "./components/Contact";
import ESG from "./components/ESG";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Innovation from "./components/Innovation";
import Insights from "./components/Insights";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Services from "./components/Services";
import Solutions from "./components/Solutions";

export default function App() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0B1620" }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Industries />
      <Solutions />
      <Products />
      <Innovation />
      <CaseStudies />
      <ESG />
      <Insights />
      <Clients />
      <Careers />
      <Contact />
      <Footer />
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            background: "#1E8EA6",
            boxShadow: "0 0 20px rgba(41,199,255,0.4)",
          }}
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 text-white" />
        </button>
      )}
    </div>
  );
}
