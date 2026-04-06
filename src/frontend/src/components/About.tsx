import { Award, Globe, Users, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: Globe, value: 100, suffix: "+", label: "Countries Served" },
  { icon: Users, value: 600, suffix: "K+", label: "Professionals Worldwide" },
  { icon: Zap, value: 5000, suffix: "+", label: "Projects Delivered" },
  { icon: Award, value: 25, suffix: "+", label: "Years of Excellence" },
];

function useCounter(target: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(current);
    }, 25);
    return () => clearInterval(timer);
  }, [target, start]);
  return count;
}

function StatCard({ icon: Icon, value, suffix, label }: (typeof stats)[0]) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCounter(value, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="glass-card glow-cyan-hover p-6 text-center transition-all duration-300"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
        style={{ background: "rgba(41,199,255,0.12)" }}
      >
        <Icon className="w-6 h-6" style={{ color: "#29C7FF" }} />
      </div>
      <div className="text-3xl font-extrabold text-gradient">
        {count}
        {suffix}
      </div>
      <div className="text-[#A9B8C6] text-sm mt-1">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24" style={{ background: "#0D1E2C" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
              About Us
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              A Global Technology & Business Transformation Partner
            </h2>
            <p className="text-[#A9B8C6] text-base leading-relaxed mb-6">
              Connected Company Nepal is a premier global technology and
              business transformation partner delivering cutting-edge solutions
              across industries. We combine deep technical expertise with
              innovation to help organizations thrive in a digital-first world.
            </p>
            <p className="text-[#A9B8C6] text-base leading-relaxed mb-8">
              Inspired by global leaders, we bring the scale of enterprise
              consulting, the agility of a technology innovator, and the reach
              of a diversified conglomerate — all from the heart of Nepal.
            </p>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
              style={{
                background: "#1E8EA6",
                boxShadow: "0 0 20px rgba(41,199,255,0.25)",
              }}
            >
              Our Services
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
