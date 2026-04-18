import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Programmes } from "@/components/site/Programmes";
import { WhyOakstar } from "@/components/site/WhyOakstar";
import { Voices } from "@/components/site/Voices";
import { FAQ } from "@/components/site/FAQ";
import { Enquiry } from "@/components/site/Enquiry";
import { Footer } from "@/components/site/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Oakstar — Playgroup, Nursery & Daycare in Mumbai";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Oakstar is a joyful preschool & daycare nurturing little learners through playgroup, nursery, daycare and activity hub programmes."
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");
  }, []);

  return (
    <div className="min-h-screen">
      <a href="#home" className="sr-only focus:not-sr-only">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Programmes />
        <WhyOakstar />
        <Voices />
        <FAQ />
        <Enquiry />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
