const cases = [
  {
    metric: "50%",
    label: "Reduction in IT incidents",
    title: "Global Enterprise IT Transformation",
    desc: "Deployed intelligent monitoring and AI-driven incident management for a Fortune 500 enterprise, cutting downtime by 50% and saving millions annually.",
    tag: "AI Operations",
  },
  {
    metric: "10x",
    label: "Faster deployment cycles",
    title: "Cloud Modernization Success",
    desc: "Migrated legacy infrastructure to a hybrid multi-cloud architecture, enabling 10x faster software delivery and 40% cost reduction.",
    tag: "Cloud",
  },
  {
    metric: "3M+",
    label: "Users onboarded in 90 days",
    title: "Digital Banking Platform Launch",
    desc: "Built and deployed a next-gen digital banking platform for a leading financial institution, onboarding 3 million users in under three months.",
    tag: "FinTech",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="casestudies"
      className="py-24"
      style={{ background: "#0D1E2C" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Impact
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Case Studies
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <div
              key={c.title}
              className="glass-card glow-cyan-hover p-6 cursor-pointer group transition-all duration-300"
            >
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(41,199,255,0.12)",
                  color: "#29C7FF",
                  border: "1px solid rgba(41,199,255,0.25)",
                }}
              >
                {c.tag}
              </span>
              <div className="mt-4 mb-1">
                <span className="text-4xl font-extrabold text-gradient">
                  {c.metric}
                </span>
              </div>
              <div className="text-[#A9B8C6] text-sm mb-4">{c.label}</div>
              <h3 className="text-white font-bold text-base mb-2 group-hover:text-[#29C7FF] transition-colors">
                {c.title}
              </h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed">{c.desc}</p>
              <button
                type="button"
                className="mt-5 text-[#29C7FF] text-xs font-semibold hover:text-white transition-colors"
              >
                Read Case Study →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
