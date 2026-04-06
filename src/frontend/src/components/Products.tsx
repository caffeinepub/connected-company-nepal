const products = [
  {
    title: "AI Operations Platform",
    desc: "Intelligent operations platform powered by machine learning and real-time analytics.",
    badge: "AI",
  },
  {
    title: "Cloud Management Platform",
    desc: "Unified cloud governance, cost optimization, and multi-cloud orchestration.",
    badge: "Cloud",
  },
  {
    title: "Digital Banking Platform",
    desc: "Next-gen digital banking solution with open APIs and embedded finance.",
    badge: "FinTech",
  },
  {
    title: "Enterprise Automation Suite",
    desc: "Comprehensive RPA and intelligent automation for enterprise workflows.",
    badge: "Automation",
  },
  {
    title: "Data Intelligence Platform",
    desc: "Real-time data analytics, visualization, and predictive intelligence.",
    badge: "Data",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24" style={{ background: "#0D1E2C" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Platforms
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Products & Platforms
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.title}
              className="glass-card glow-cyan-hover p-6 transition-all duration-300 cursor-pointer group relative"
            >
              <span
                className="absolute top-4 right-4 text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(41,199,255,0.15)",
                  color: "#29C7FF",
                  border: "1px solid rgba(41,199,255,0.3)",
                }}
              >
                {p.badge}
              </span>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(30,142,166,0.3), rgba(41,199,255,0.1))",
                }}
              >
                <div
                  className="w-6 h-6 rounded-md"
                  style={{
                    background: "linear-gradient(135deg, #1E8EA6, #29C7FF)",
                  }}
                />
              </div>
              <h3 className="text-white font-bold text-base mb-2 group-hover:text-[#29C7FF] transition-colors pr-16">
                {p.title}
              </h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed">{p.desc}</p>
              <button
                type="button"
                className="mt-4 text-[#29C7FF] text-xs font-semibold hover:text-white transition-colors"
              >
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
