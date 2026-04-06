const segments = [
  {
    emoji: "🏆",
    title: "Fortune 500 Companies",
    desc: "Trusted by the world's largest enterprises across finance, energy, healthcare, and retail.",
  },
  {
    emoji: "🌍",
    title: "Global Enterprises",
    desc: "Delivering digital transformation for multinational corporations in 100+ countries.",
  },
  {
    emoji: "🚀",
    title: "Startups & SMEs",
    desc: "Enabling fast-growing startups and SMEs to scale with enterprise-grade technology.",
  },
];

export default function Clients() {
  return (
    <section className="py-24" style={{ background: "#0B1620" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Trust
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Clients & Partners
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {segments.map((s) => (
            <div
              key={s.title}
              className="glass-card glow-cyan-hover p-8 text-center transition-all duration-300"
            >
              <div className="text-5xl mb-4">{s.emoji}</div>
              <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        {/* Trust bar */}
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(30,142,166,0.15), rgba(41,199,255,0.05))",
            border: "1px solid rgba(41,199,255,0.2)",
          }}
        >
          <p className="text-[#A9B8C6] text-base mb-2">
            Trusted by <span className="text-white font-bold">200+</span> global
            organizations
          </p>
          <p className="text-[#8FA3B3] text-sm">
            delivering over{" "}
            <span className="text-[#29C7FF] font-semibold">$10B</span> in
            digital value transformation
          </p>
        </div>
      </div>
    </section>
  );
}
