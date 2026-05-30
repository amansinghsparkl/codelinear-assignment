"use client";

export default function Marquee() {
  const items = ["N7", "✳", "Say 👋 to the new way of banking", "✳", "CB7", "✳", "Say 👋 to the new way of banking", "✳"];
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <section className="bg-white py-6 overflow-hidden border-y border-gray-100" id="marquee">
      <div className="relative flex">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {repeated.map((item, i) => (
            <span
              key={i}
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold select-none ${
                item === "N7" || item === "CB7"
                  ? "gradient-text"
                  : item === "✳"
                  ? "text-primary/40 text-lg"
                  : "text-dark-bg"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
