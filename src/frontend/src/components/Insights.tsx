const posts = [
  {
    tag: "AI & Cloud",
    title: "The Future of AI-Driven Infrastructure in 2026",
    desc: "How artificial intelligence is reshaping infrastructure management and why enterprises must prepare now.",
    date: "March 2026",
  },
  {
    tag: "Digital Transformation",
    title: "Digital Transformation Playbook for Enterprises",
    desc: "Key strategies and frameworks that leading enterprises are using to accelerate their digital transformation journeys.",
    date: "February 2026",
  },
  {
    tag: "Cybersecurity",
    title: "Zero Trust Security: A Non-Negotiable for Modern Business",
    desc: "Why Zero Trust has become the gold standard for enterprise cybersecurity in a remote-first world.",
    date: "January 2026",
  },
];

export default function Insights() {
  return (
    <section id="insights" className="py-24" style={{ background: "#0D1E2C" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Blog
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Insights & Thought Leadership
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <div
              key={p.title}
              className="glass-card glow-cyan-hover p-6 cursor-pointer group transition-all duration-300 flex flex-col"
            >
              <span
                className="self-start text-xs font-bold px-2 py-0.5 rounded-full mb-4"
                style={{
                  background: "rgba(41,199,255,0.1)",
                  color: "#29C7FF",
                  border: "1px solid rgba(41,199,255,0.2)",
                }}
              >
                {p.tag}
              </span>
              <h3 className="text-white font-bold text-base mb-3 group-hover:text-[#29C7FF] transition-colors leading-snug flex-1">
                {p.title}
              </h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed mb-4">
                {p.desc}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[#8FA3B3] text-xs">{p.date}</span>
                <button
                  type="button"
                  className="text-[#29C7FF] text-xs font-semibold hover:text-white transition-colors"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
