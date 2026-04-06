const footerLinks = {
  Solutions: [
    "Smart Enterprise",
    "Digital Workplace",
    "Customer Experience",
    "Supply Chain",
    "Smart Cities",
    "Industry 4.0",
  ],
  Company: [
    "About Us",
    "Leadership",
    "Careers",
    "Press & Media",
    "Investors",
    "Contact",
  ],
  Services: [
    "Digital & IT Services",
    "Cloud & Infrastructure",
    "AI & Automation",
    "Cybersecurity",
    "Engineering & Tech",
  ],
  Resources: [
    "Case Studies",
    "Insights & Blog",
    "Whitepapers",
    "Sustainability (ESG)",
    "Privacy Policy",
    "Terms of Use",
  ],
};

export default function Footer() {
  const scrollTo = (href: string) => {
    const map: Record<string, string> = {
      "About Us": "#about",
      Careers: "#careers",
      Contact: "#contact",
      "Case Studies": "#casestudies",
      "Insights & Blog": "#insights",
      "Sustainability (ESG)": "#esg",
    };
    const id = map[href];
    if (id) document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="investors"
      style={{ background: "#060F18", borderTop: "1px solid #1A2E3A" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg"
                style={{
                  background: "linear-gradient(135deg, #1E8EA6, #29C7FF)",
                  color: "#0B1620",
                }}
              >
                C
              </div>
              <div>
                <div className="text-white font-bold text-sm leading-tight">
                  Connected Company
                </div>
                <div className="text-[#29C7FF] text-xs">Nepal</div>
              </div>
            </div>
            <p className="text-[#8FA3B3] text-xs leading-relaxed mb-4">
              Global technology & business transformation partner driving
              digital innovation from the heart of Nepal.
            </p>
            <div className="flex gap-3">
              {["in", "tw", "fb", "yt"].map((s) => (
                <div
                  key={s}
                  className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                  style={{
                    background: "rgba(41,199,255,0.1)",
                    border: "1px solid #2E4D5A",
                  }}
                >
                  <span className="text-[#29C7FF] text-xs font-bold">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link)}
                      className="text-[#8FA3B3] text-xs hover:text-[#29C7FF] transition-colors text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1A2E3A] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8FA3B3] text-xs">
            © 2026 Connected Company Nepal. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-[#29C7FF] text-xs hover:text-white transition-colors"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
