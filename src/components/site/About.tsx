export const About = () => {
  return (
    <section id="about" className="section-pad relative">
      <div className="container grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary blob -z-10 animate-float-slow" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/40 blob -z-10 animate-drift" />
            <div className="aspect-square bg-sun blob shadow-card relative overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-7xl mb-2">🌳</div>
                <div className="font-display text-2xl font-bold text-primary-foreground">
                  Rooted in love.<br />Reaching for the sky.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/15 text-secondary font-bold text-xs uppercase tracking-wider">
            About Oakstar
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-balance">
            A second home where{" "}
            <span className="text-secondary">curiosity</span> grows wings.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Oakstar is a thoughtfully designed preschool and daycare where children explore,
            create, and discover at their own pace. Our nurturing educators, vibrant spaces
            and play-led curriculum help every child build confidence, kindness and a
            lifelong love for learning.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              { icon: "🎨", title: "Play-led learning", desc: "Joy is the best teacher." },
              { icon: "🤗", title: "Gentle, trained staff", desc: "Hugs included, always." },
              { icon: "🌱", title: "Holistic growth", desc: "Mind, body, heart together." },
              { icon: "🛡️", title: "Safe spaces", desc: "Every detail, child-first." },
            ].map((item) => (
              <div key={item.title} className="flex gap-3 p-4 rounded-2xl bg-card/60 hover:bg-card transition-colors">
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <div className="font-display font-bold">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
