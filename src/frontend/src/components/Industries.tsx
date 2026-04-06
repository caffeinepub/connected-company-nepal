const industries = [
  {
    title: "Banking & Financial Services",
    emoji: "🏦",
    color: "from-[#0A2845] to-[#1A4070]",
  },
  { title: "Healthcare", emoji: "🏥", color: "from-[#082B2B] to-[#0F4040]" },
  {
    title: "Energy & Utilities",
    emoji: "⚡",
    color: "from-[#1A2808] to-[#2B4010]",
  },
  {
    title: "Retail & E-commerce",
    emoji: "🛒",
    color: "from-[#2B1A08] to-[#402B10]",
  },
  {
    title: "Telecommunications",
    emoji: "📡",
    color: "from-[#1A0830] to-[#2B1045]",
  },
  { title: "Manufacturing", emoji: "🏭", color: "from-[#1A1008] to-[#2B2010]" },
  {
    title: "Government & Public Sector",
    emoji: "🏛️",
    color: "from-[#08102B] to-[#101A40]",
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="py-24"
      style={{ background: "#0D1E2C" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-[#29C7FF] text-sm font-semibold uppercase tracking-widest mb-3">
            Sectors
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Industries We Serve
          </h2>
          <div
            className="w-16 h-1 rounded-full mx-auto"
            style={{ background: "linear-gradient(90deg, #1E8EA6, #29C7FF)" }}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.title}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group h-36 bg-gradient-to-br ${ind.color} border border-[#2E4D5A] hover:border-[#29C7FF] transition-all duration-300 hover:scale-105 glow-cyan-hover`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {ind.emoji}
                </div>
                <div className="text-white font-semibold text-sm leading-tight">
                  {ind.title}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
