import logo from "@/assets/oak-mascot.png";
import flowerBorder from "@/assets/flower-border.png";

export const Footer = () => {
  return (
    <footer className="relative pt-32 mt-12 bg-gradient-to-b from-transparent to-primary/20">
      <img
        src={flowerBorder}
        alt=""
        aria-hidden
        loading="lazy"
        width={1920}
        height={512}
        className="absolute -top-2 left-0 w-full h-32 object-cover object-bottom select-none pointer-events-none"
      />

      <div className="container pb-10">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Oakstar" width={48} height={48} className="w-12 h-12" />
              <div>
                <div className="font-display text-2xl font-bold">
                  Oak<span className="text-accent">star</span>
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-semibold">
                  playgroup · nursery · daycare
                </div>
              </div>
            </div>
            <p className="mt-4 text-muted-foreground max-w-sm">
              A joyful preschool & daycare where every child is encouraged to grow,
              learn and shine bright.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold mb-3">Explore</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about" className="hover:text-accent">About</a></li>
              <li><a href="#programmes" className="hover:text-accent">Programmes</a></li>
              <li><a href="#why" className="hover:text-accent">Why Oakstar</a></li>
              <li><a href="#faq" className="hover:text-accent">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-3">Visit</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>+91 98765 43210</li>
              <li>hello@oakstar.in</li>
              <li>Oakstar Campus, Mumbai, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-wrap gap-3 items-center justify-between text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} Oakstar. Made with 💛 for little learners.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent">Privacy</a>
            <a href="#" className="hover:text-accent">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
