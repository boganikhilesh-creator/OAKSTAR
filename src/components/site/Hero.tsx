import heroKids from "@/assets/hero-kids.png";

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-hero">
      {/* Floating doodles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-[8%] w-10 h-10 bg-accent/70 blob animate-float-slow" />
        <div className="absolute top-40 right-[10%] w-16 h-16 bg-secondary/60 rounded-full animate-float" />
        <div className="absolute bottom-32 left-[15%] w-8 h-8 bg-primary blob animate-drift" />
        <div className="absolute top-1/2 right-[6%] w-6 h-6 bg-accent rounded-full animate-float-slow" />
        <div className="absolute bottom-40 right-[20%] w-12 h-12 border-4 border-secondary/70 rounded-full animate-spin-slow" />
      </div>

      <div className="container relative grid lg:grid-cols-2 gap-12 items-center pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="animate-pop-in">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent font-bold text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Admissions Open 2025-26
          </span>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-balance">
            Where little{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-accent">stars</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 8 Q 50 1 100 7 T 198 6"
                  stroke="hsl(var(--primary))"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{" "}
            shine bright.
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            At Oakstar, every child finds the room to grow, the friends to play with,
            and the gentle hands to guide them. A joyful preschool & daycare designed
            around curiosity, care and big imaginations.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#enquire" className="btn-pop bg-accent text-accent-foreground shadow-pop-pink hover:brightness-110">
              Book a Visit →
            </a>
            <a href="#programmes" className="btn-pop bg-card text-foreground shadow-pop-blue hover:bg-secondary/10 border-2 border-secondary">
              Explore Programmes
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 flex-wrap">
            <Stat number="500+" label="Happy families" />
            <Stat number="15+" label="Years of care" />
            <Stat number="100%" label="Smiles guaranteed" />
          </div>
        </div>

        <div className="relative animate-pop-in" style={{ animationDelay: "0.15s" }}>
          <div className="absolute inset-0 bg-sun blob blur-2xl opacity-50 scale-90 animate-float-slow" />
          <img
            src={heroKids}
            alt="Cheerful preschool children playing in a sunny meadow with flowers and balloons"
            width={1280}
            height={1024}
            className="relative w-full h-auto"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
};

const Stat = ({ number, label }: { number: string; label: string }) => (
  <div>
    <div className="font-display text-3xl font-bold text-foreground">{number}</div>
    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
  </div>
);
