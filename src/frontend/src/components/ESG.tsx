import { Heart, Leaf, Scale } from "lucide-react";

const pillars = [
  {
    icon: Leaf,
    title: "Environmental",
    desc: "We are committed to reducing our carbon footprint, promoting sustainable technology practices, and driving a greener digital future.",
    items: [
      "Carbon-neutral operations",
      "Green data centers",
      "Sustainable supply chain",
    ],
  },
  {
    icon: Heart,
    title: "Social",
    desc: "Empowering communities, championing diversity, and investing in education to create lasting social impact.",
    items: [
      "Community tech programs",
      "Digital literacy initiatives",
      "Inclusive workforce",
    ],
  },
  {
    icon: Scale,
    title: "Governance",
    desc: "Operating with transparency, accountability, and the highest standards of business ethics and compliance.",
    items: [
      "Transparent reporting",
      "Board accountability",
      "Ethical AI practices",
    ],
  },
];

export default function ESG() {
  return (
    <section id="esg" className="py-24" style={{ background: "#0B1620" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            ESG
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Sustainability & Responsibility
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="glass-card p-6 glow-cyan-hover transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "rgba(41,199,255,0.1)" }}
              >
                <p.icon className="w-6 h-6" style={{ color: "#29C7FF" }} />
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{p.title}</h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed mb-4">
                {p.desc}
              </p>
              <ul className="space-y-1.5">
                {p.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[#A9B8C6] text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#29C7FF]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
