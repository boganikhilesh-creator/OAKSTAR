const reasons = [
  { icon: "💛", title: "Personalised attention", desc: "Small ratios so each child is seen, heard and celebrated." },
  { icon: "🛡️", title: "Safe & stimulating spaces", desc: "Bright, child-proofed rooms designed for wonder and safety." },
  { icon: "🎭", title: "Interactive engagement", desc: "Hands-on play, stories and projects that spark big ideas." },
  { icon: "👩‍🏫", title: "Skilled educators", desc: "Trained, warm caregivers who treat your child like family." },
  { icon: "🤝", title: "Empathy & teamwork", desc: "Daily moments that grow kindness and collaboration." },
  { icon: "🥗", title: "Healthy meals", desc: "Freshly cooked, nutritious food kids genuinely enjoy." },
];

export const WhyOakstar = () => {
  return (
    <section id="why" className="section-pad relative">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent font-bold text-xs uppercase tracking-wider">
            Why Oakstar
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-balance">
            Six little reasons parents{" "}
            <span className="text-accent">love us</span>.
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="doodle-card text-center"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="text-5xl mb-3 inline-block animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                {r.icon}
              </div>
              <h3 className="font-display text-xl font-bold">{r.title}</h3>
              <p className="mt-2 text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
