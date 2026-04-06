import { Bot, Cloud, Cpu, Monitor, Shield } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Monitor,
    title: "Digital & IT Services",
    desc: "End-to-end IT consulting and digital transformation for enterprise growth.",
    items: [
      "IT Consulting",
      "Digital Transformation",
      "Enterprise Solutions",
      "Application Development",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    desc: "Modern cloud solutions for scalable, resilient enterprise infrastructure.",
    items: [
      "Cloud Migration & Management",
      "Data Centers",
      "Hybrid IT Infrastructure",
      "Network Services",
    ],
  },
  {
    icon: Bot,
    title: "AI & Automation",
    desc: "Harness AI and intelligent automation to drive operational excellence.",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Intelligent Automation",
      "Data Analytics",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    desc: "Comprehensive security solutions to protect your digital assets.",
    items: ["Zero Trust Security", "Threat Monitoring", "Risk & Compliance"],
  },
  {
    icon: Cpu,
    title: "Engineering & Technology",
    desc: "Next-gen engineering platforms and DevOps for scalable systems.",
    items: ["IoT Solutions", "Platform Engineering", "DevOps"],
  },
];

function ServiceCard({
  icon: Icon,
  title,
  desc,
  items,
  index,
}: (typeof services)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`glass-card glow-cyan-hover p-6 transition-all duration-500 cursor-pointer group ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: "rgba(41,199,255,0.1)" }}
      >
        <Icon
          className="w-6 h-6 group-hover:scale-110 transition-transform"
          style={{ color: "#29C7FF" }}
        />
      </div>
      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#29C7FF] transition-colors">
        {title}
      </h3>
      <p className="text-[#8FA3B3] text-sm mb-4 leading-relaxed">{desc}</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-[#A9B8C6] text-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#29C7FF]" />
            {item}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="mt-5 text-[#29C7FF] text-xs font-semibold hover:text-white transition-colors"
      >
        Learn More →
      </button>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24" style={{ background: "#0B1620" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            What We Do
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Our Core Services
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
