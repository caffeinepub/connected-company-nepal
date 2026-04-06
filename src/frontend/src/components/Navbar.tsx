import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services", hasMega: true },
  { label: "Industries", href: "#industries" },
  { label: "Solutions", href: "#solutions" },
  { label: "Products", href: "#products" },
  { label: "Innovation", href: "#innovation" },
  { label: "Sustainability", href: "#esg" },
  { label: "Case Studies", href: "#casestudies" },
  { label: "Insights", href: "#insights" },
  { label: "Careers", href: "#careers" },
  { label: "Investors", href: "#investors" },
];

const megaServices = [
  {
    icon: "💡",
    title: "Digital & IT Services",
    desc: "IT Consulting & Digital Transformation",
  },
  {
    icon: "☁️",
    title: "Cloud & Infrastructure",
    desc: "Cloud Migration & Data Centers",
  },
  {
    icon: "🤖",
    title: "AI & Automation",
    desc: "Machine Learning & Intelligent Automation",
  },
  {
    icon: "🔐",
    title: "Cybersecurity",
    desc: "Zero Trust & Threat Monitoring",
  },
  {
    icon: "🔧",
    title: "Engineering & Technology",
    desc: "IoT, DevOps & Platform Engineering",
  },
  {
    icon: "📊",
    title: "Data Intelligence",
    desc: "Analytics & Business Intelligence",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setMegaOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md border-b border-[#2E4D5A]" : ""
      }`}
      style={{ background: scrolled ? "rgba(11,22,32,0.95)" : "transparent" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-3"
            onClick={() => handleNav("#home")}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg"
              style={{
                background: "linear-gradient(135deg, #1E8EA6, #29C7FF)",
                color: "#0B1620",
              }}
            >
              C
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-sm leading-tight">
                Connected Company
              </div>
              <div className="text-[#29C7FF] text-xs font-medium">Nepal</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 relative">
            {navLinks.slice(0, 6).map((link) => (
              <div key={link.label} className="relative">
                <button
                  type="button"
                  onMouseEnter={() =>
                    link.hasMega ? setMegaOpen(true) : setMegaOpen(false)
                  }
                  onMouseLeave={() => !link.hasMega && setMegaOpen(false)}
                  onClick={() => !link.hasMega && handleNav(link.href)}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-[#A9B8C6] hover:text-[#29C7FF] transition-colors duration-200 rounded-md hover:bg-[rgba(41,199,255,0.06)]"
                >
                  {link.label}
                  {link.hasMega && <ChevronDown className="w-3 h-3" />}
                </button>
              </div>
            ))}
            {navLinks.slice(6, 9).map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="flex items-center gap-1 px-3 py-2 text-sm text-[#A9B8C6] hover:text-[#29C7FF] transition-colors duration-200 rounded-md hover:bg-[rgba(41,199,255,0.06)]"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
              style={{
                background: "#1E8EA6",
                boxShadow: "0 0 15px rgba(41,199,255,0.3)",
              }}
            >
              Contact Us
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mega Menu */}
      {megaOpen && (
        <div
          className="hidden lg:block absolute top-16 left-0 right-0 mx-auto max-w-4xl rounded-2xl p-6 border border-[#2E4D5A]"
          style={{
            background: "rgba(13,30,44,0.97)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="grid grid-cols-3 gap-4">
            {megaServices.map((s) => (
              <button
                type="button"
                key={s.title}
                className="flex items-start gap-3 p-3 rounded-xl transition-all duration-200 hover:bg-[rgba(41,199,255,0.08)] group text-left"
                onClick={() => handleNav("#services")}
              >
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <div className="text-white text-sm font-semibold group-hover:text-[#29C7FF] transition-colors">
                    {s.title}
                  </div>
                  <div className="text-[#A9B8C6] text-xs mt-0.5">{s.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t border-[#2E4D5A] py-4 px-4"
          style={{
            background: "rgba(11,22,32,0.98)",
            backdropFilter: "blur(16px)",
          }}
        >
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left px-4 py-3 text-[#A9B8C6] hover:text-[#29C7FF] hover:bg-[rgba(41,199,255,0.06)] rounded-lg transition-colors text-sm"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav("#contact")}
            className="mt-3 w-full px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ background: "#1E8EA6" }}
          >
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
}
