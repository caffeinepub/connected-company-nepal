export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #060F18 0%, #0B1620 40%, #0F2432 100%)",
      }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(41,199,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(41,199,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing ring */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] animate-float">
        <div
          className="absolute inset-0 rounded-full animate-glow-pulse"
          style={{
            border: "2px solid rgba(41,199,255,0.4)",
            boxShadow:
              "0 0 80px rgba(41,199,255,0.2), inset 0 0 80px rgba(41,199,255,0.05)",
          }}
        />
        <div
          className="absolute inset-8 rounded-full animate-spin-slow"
          style={{
            border: "1px solid rgba(41,199,255,0.2)",
            borderTopColor: "rgba(41,199,255,0.6)",
          }}
        />
        <div
          className="absolute inset-16 rounded-full"
          style={{
            border: "1px solid rgba(41,199,255,0.15)",
          }}
        />
        <div
          className="absolute inset-1/3 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(41,199,255,0.15), transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="lg:ml-auto lg:w-3/5 xl:w-1/2">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2E4D5A] text-xs text-[#29C7FF] mb-6"
            style={{ background: "rgba(41,199,255,0.07)" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#29C7FF] animate-pulse" />
            Global IT Services & Digital Transformation
          </div>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-white leading-tight uppercase mb-6">
            Driving Global{" "}
            <span className="text-gradient">Digital Transformation</span> From
            the Heart of Nepal
          </h1>
          <p className="text-[#A9B8C6] text-base md:text-lg leading-relaxed mb-10 max-w-lg">
            From cloud to AI, infrastructure to digital transformation — we help
            enterprises scale, innovate, and lead globally. End-to-end IT
            services and consulting for the modern world.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollTo("#services")}
              className="px-8 py-3.5 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1E8EA6, #17B7C8)",
                boxShadow: "0 0 25px rgba(41,199,255,0.35)",
              }}
            >
              Explore Our Services
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="px-8 py-3.5 rounded-full font-semibold text-white text-sm border border-[#3A5A68] transition-all duration-300 hover:border-[#29C7FF] hover:bg-[rgba(41,199,255,0.06)]"
              style={{ background: "#233844" }}
            >
              Schedule a Consultation
            </button>
          </div>

          {/* Quick stats */}
          <div className="mt-14 grid grid-cols-3 gap-6">
            {[
              { val: "100+", label: "Countries" },
              { val: "600K+", label: "Professionals" },
              { val: "25+", label: "Years" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-gradient">
                  {s.val}
                </div>
                <div className="text-[#8FA3B3] text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
