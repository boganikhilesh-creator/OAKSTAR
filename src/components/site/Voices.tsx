const quotes = [
  {
    text: "Oakstar feels like a second home. Our daughter has bloomed into a confident, caring little person.",
    name: "Aanya & Rohit Sharma",
    role: "Parents of Mira (Nursery '24)",
    color: "bg-primary/30",
  },
  {
    text: "The educators are kind, patient and incredibly attentive. Our son actually asks to go to school!",
    name: "Sneha & Karan Mehta",
    role: "Parents of Vihaan (Playgroup '24)",
    color: "bg-accent/25",
  },
  {
    text: "From healthy meals to creative art days — Oakstar's daycare gives us peace of mind every single day.",
    name: "Priyanka & Anirban Bose",
    role: "Parents of Pari (Daycare '23)",
    color: "bg-secondary/25",
  },
];

export const Voices = () => {
  return (
    <section id="voices" className="section-pad relative bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/15 text-secondary font-bold text-xs uppercase tracking-wider">
            Parents Speak
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-balance">
            Stories from our <span className="text-secondary">Oakstar</span> family.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <figure
              key={q.name}
              className={`doodle-card relative ${i === 1 ? "md:-translate-y-6" : ""}`}
            >
              <div className={`absolute -top-5 left-6 w-12 h-12 ${q.color} blob flex items-center justify-center font-display text-3xl text-foreground`}>
                ❝
              </div>
              <blockquote className="mt-6 text-foreground/90 leading-relaxed">
                {q.text}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-border">
                <div className="font-display font-bold">{q.name}</div>
                <div className="text-sm text-muted-foreground">{q.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
