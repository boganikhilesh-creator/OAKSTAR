import playgroup from "@/assets/programme-playgroup.png";
import nursery from "@/assets/programme-nursery.png";
import daycare from "@/assets/programme-daycare.png";
import activity from "@/assets/programme-activity.png";

const programmes = [
  {
    img: playgroup,
    title: "Playgroup",
    age: "1.5 – 2 years",
    color: "bg-primary/25",
    accent: "shadow-pop",
    points: [
      "First steps into shapes, colours & numbers through play",
      "Fine and gross motor skills via hands-on activities",
      "Cooperative play that sparks early friendships",
    ],
  },
  {
    img: nursery,
    title: "Nursery",
    age: "2 – 3 years",
    color: "bg-accent/25",
    accent: "shadow-pop-pink",
    points: [
      "Storytelling, rhymes & gentle introduction to letters",
      "Sensory play to enhance cognitive development",
      "Sharing, problem-solving and emotional learning",
    ],
  },
  {
    img: daycare,
    title: "Daycare",
    age: "6 months – 10 years",
    color: "bg-secondary/25",
    accent: "shadow-pop-blue",
    points: [
      "Safe, nurturing care through the whole day",
      "Healthy meals, naps and structured engagement",
      "Personalised attention from caring educators",
    ],
  },
  {
    img: activity,
    title: "Activity Hub",
    age: "3 – 10 years",
    color: "bg-success/25",
    accent: "shadow-pop",
    points: [
      "Art, music, dance, sports & STEM workshops",
      "Hobby tracks that nurture lifelong passions",
      "Screen-free time for creativity to flourish",
    ],
  },
];

export const Programmes = () => {
  return (
    <section id="programmes" className="section-pad relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/25 text-foreground font-bold text-xs uppercase tracking-wider">
            Our Programmes
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-balance">
            Little adventures for every <span className="text-accent">age</span>.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From first giggles to school-ready stars — programmes designed to
            grow with your child.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {programmes.map((p, i) => (
            <article
              key={p.title}
              className={`doodle-card group ${i % 2 ? "md:translate-y-8" : ""}`}
            >
              <div className={`${p.color} blob aspect-[4/3] flex items-center justify-center overflow-hidden mb-6`}>
                <img
                  src={p.img}
                  alt={`${p.title} programme illustration`}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-3/4 h-3/4 object-contain group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500"
                />
              </div>
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <h3 className="font-display text-3xl font-bold">{p.title}</h3>
                <span className="px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold uppercase tracking-wider">
                  {p.age}
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-muted-foreground">
                    <span className="text-accent font-bold">✦</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
