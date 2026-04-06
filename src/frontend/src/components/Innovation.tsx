import { FlaskConical, Lightbulb, Zap } from "lucide-react";

const items = [
  {
    icon: Lightbulb,
    title: "AI-Powered Infrastructure",
    desc: "Leveraging artificial intelligence to build self-healing, predictive, and intelligent infrastructure systems.",
  },
  {
    icon: Zap,
    title: "Automation-First Operations",
    desc: "Driving operational efficiency through intelligent automation, reducing manual effort and human error.",
  },
  {
    icon: FlaskConical,
    title: "Research & Innovation Labs",
    desc: "Our dedicated R&D labs explore next-gen technologies to deliver breakthrough solutions for tomorrow's challenges.",
  },
];

export default function Innovation() {
  return (
    <section
      id="innovation"
      className="py-24 relative overflow-hidden"
      style={{ background: "#0B1620" }}
    >
      {/* Glow background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(41,199,255,0.04) 0%, transparent 70%)",
          }}
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            R&D
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Innovation & Technology
          </h2>
          <p className="text-[#A9B8C6] max-w-2xl mx-auto">
            We leverage next-gen technologies like AI, cloud, and automation to
            build resilient and scalable systems for the future.
          </p>
          <div
            className="w-16 h-1 rounded-full mx-auto mt-4"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.title} className="text-center group">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(41,199,255,0.08)",
                  border: "1px solid rgba(41,199,255,0.2)",
                  boxShadow: "0 0 30px rgba(41,199,255,0.1)",
                }}
              >
                <item.icon className="w-10 h-10" style={{ color: "#29C7FF" }} />
              </div>
              <h3 className="text-white font-bold text-xl mb-3 group-hover:text-[#29C7FF] transition-colors">
                {item.title}
              </h3>
              <p className="text-[#8FA3B3] text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
