import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/oak-mascot.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Why Oakstar", href: "#why" },
  { label: "Voices", href: "#voices" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#enquire" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-lg shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between py-3">
        <a href="#home" className="flex items-center gap-2 group">
          <img
            src={logo}
            alt="Oakstar mascot logo"
            width={48}
            height={48}
            className="w-11 h-11 group-hover:animate-wiggle wiggle-on-hover"
          />
          <div className="leading-tight">
            <div className="font-display text-2xl font-bold text-foreground">
              Oak<span className="text-accent">star</span>
            </div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-semibold">
              playgroup · nursery · daycare
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 rounded-full text-sm font-semibold text-foreground/80 hover:text-accent hover:bg-accent/10 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#enquire"
          className="hidden lg:inline-flex btn-pop bg-accent text-accent-foreground shadow-pop-pink hover:brightness-110"
        >
          Enquire Now
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-full bg-card shadow-soft"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-card/95 backdrop-blur-lg border-t border-border animate-pop-in">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl font-semibold hover:bg-primary/15"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#enquire"
              onClick={() => setOpen(false)}
              className="btn-pop bg-accent text-accent-foreground shadow-pop-pink mt-2"
            >
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
