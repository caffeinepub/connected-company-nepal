const benefits = [
  {
    emoji: "📚",
    title: "Continuous Learning",
    desc: "World-class training programs and certifications",
  },
  {
    emoji: "🌏",
    title: "Global Exposure",
    desc: "Work with teams across 100+ countries",
  },
  {
    emoji: "💡",
    title: "Innovation Culture",
    desc: "Drive change with cutting-edge technologies",
  },
  {
    emoji: "🤝",
    title: "Inclusive Community",
    desc: "Diverse, equitable, and welcoming workplace",
  },
];

export default function Careers() {
  return (
    <section id="careers" className="py-24" style={{ background: "#0D1E2C" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
              Join Us
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              Build Your Future with Connected Company Nepal
            </h2>
            <p className="text-[#A9B8C6] text-base leading-relaxed mb-8">
              We are always looking for talented, passionate individuals to join
              our global team. Whether you're a fresh graduate or a seasoned
              professional, there's a place for you here.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((b) => (
                <div key={b.title} className="flex items-start gap-3">
                  <span className="text-2xl">{b.emoji}</span>
                  <div>
                    <div className="text-white font-semibold text-sm">
                      {b.title}
                    </div>
                    <div className="text-[#8FA3B3] text-xs">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3.5 rounded-full font-semibold text-white text-sm transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1E8EA6, #17B7C8)",
                boxShadow: "0 0 20px rgba(41,199,255,0.3)",
              }}
            >
              View Open Positions
            </button>
          </div>
          <div className="glass-card p-8">
            <h3 className="text-white font-bold text-xl mb-6">
              Current Openings
            </h3>
            {[
              {
                role: "Senior Cloud Architect",
                dept: "Cloud & Infrastructure",
                type: "Full-time",
              },
              {
                role: "AI/ML Engineer",
                dept: "AI & Automation",
                type: "Full-time",
              },
              {
                role: "Cybersecurity Analyst",
                dept: "Security",
                type: "Full-time",
              },
              {
                role: "Digital Transformation Consultant",
                dept: "Digital Services",
                type: "Contract",
              },
            ].map((job) => (
              <div
                key={job.role}
                className="flex items-center justify-between py-4 border-b border-[#2E4D5A] last:border-0 group cursor-pointer"
              >
                <div>
                  <div className="text-white font-semibold text-sm group-hover:text-[#29C7FF] transition-colors">
                    {job.role}
                  </div>
                  <div className="text-[#8FA3B3] text-xs">{job.dept}</div>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: "rgba(41,199,255,0.1)",
                    color: "#29C7FF",
                    border: "1px solid rgba(41,199,255,0.2)",
                  }}
                >
                  {job.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
