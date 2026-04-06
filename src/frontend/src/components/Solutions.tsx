const solutions = [
  {
    title: "Smart Enterprise",
    desc: "Integrated enterprise systems with AI-powered insights and automation.",
    emoji: "🏢",
  },
  {
    title: "Digital Workplace",
    desc: "Modern workforce tools enabling collaboration and productivity at scale.",
    emoji: "💼",
  },
  {
    title: "Customer Experience",
    desc: "Omnichannel CX solutions for exceptional customer engagement.",
    emoji: "⭐",
  },
  {
    title: "Supply Chain Transformation",
    desc: "End-to-end supply chain visibility and optimization.",
    emoji: "🔗",
  },
  {
    title: "Smart Cities",
    desc: "Technology-driven urban solutions for connected communities.",
    emoji: "🌆",
  },
  {
    title: "Industry 4.0",
    desc: "Next-generation manufacturing with IoT, AI, and automation.",
    emoji: "⚙️",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24" style={{ background: "#0B1620" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Business Focus
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Our Solutions
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="glass-card glow-cyan-hover p-6 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-4xl mb-4">{s.emoji}</div>
              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#29C7FF] transition-colors">
                {s.title}
              </h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed">{s.desc}</p>
              <button
                type="button"
                className="mt-4 text-[#29C7FF] text-xs font-semibold hover:text-white transition-colors"
              >
                Explore →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
