import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How can I enrol my child at Oakstar?",
    a: "Fill out the enquiry form on this page or call us directly. Our admissions team will guide you through a simple visit, an introduction session and onboarding.",
  },
  {
    q: "What curriculum or approach does Oakstar follow?",
    a: "We blend play-based learning with elements of Montessori and Reggio Emilia. Our curriculum builds cognitive, social, emotional and physical skills through age-appropriate, joyful activities.",
  },
  {
    q: "Will Oakstar prepare my child for mainstream school?",
    a: "Yes. Our programmes intentionally develop foundational literacy, numeracy, social skills and independence so children transition into formal school confidently.",
  },
  {
    q: "What does a typical day at Oakstar Daycare look like?",
    a: "Mornings begin with circle time and free play, followed by themed learning, snacks, outdoor or sensory play, a nourishing lunch, nap time, and afternoon creative or story sessions.",
  },
  {
    q: "What safety measures do you have?",
    a: "Controlled access, CCTV, trained staff, child-proofed interiors, hygiene protocols and emergency preparedness — your child's safety is non-negotiable for us.",
  },
  {
    q: "Why are the early years so important?",
    a: "Around 85% of brain development happens before age five. These years shape personality, intelligence, social skills and lifelong learning habits — which is exactly what Oakstar is built for.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="section-pad">
      <div className="container max-w-3xl">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/25 text-foreground font-bold text-xs uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-balance">
            Curious questions, <span className="text-accent">caring</span> answers.
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="bg-card rounded-2xl border-2 border-border px-6 shadow-soft data-[state=open]:border-accent transition-colors"
            >
              <AccordionTrigger className="font-display text-lg font-semibold text-left hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
