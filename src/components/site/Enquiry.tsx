import { useState } from "react";
import { toast } from "sonner";

export const Enquiry = () => {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    programme: "Playgroup",
    message: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Please share your name and contact number.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thanks! We'll be in touch within 24 hours. 🌟");
      setForm({ name: "", phone: "", email: "", programme: "Playgroup", message: "" });
    }, 700);
  };

  return (
    <section id="enquire" className="section-pad relative">
      <div className="container">
        <div className="relative grid lg:grid-cols-2 gap-0 rounded-[2.5rem] overflow-hidden shadow-card">
          {/* Left side */}
          <div className="bg-sun p-10 md:p-14 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-accent/30 blob animate-float-slow" />
            <div className="absolute -bottom-12 -left-8 w-40 h-40 bg-secondary/30 rounded-full animate-float" />
            <div className="relative">
              <span className="inline-block px-4 py-1.5 rounded-full bg-foreground text-background font-bold text-xs uppercase tracking-wider">
                Admission Enquiry
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-foreground text-balance">
                Let's start your child's <span className="italic">happy</span> journey.
              </h2>
              <p className="mt-4 text-foreground/80 text-lg">
                Drop your details and our team will reach out with a friendly call,
                a school tour, and answers to all your questions.
              </p>

              <div className="mt-10 space-y-4">
                <ContactRow icon="📞" label="Call us" value="+91 98765 43210" />
                <ContactRow icon="✉️" label="Email" value="hello@oakstar.in" />
                <ContactRow icon="📍" label="Visit" value="Oakstar Campus, Mumbai, India" />
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="bg-card p-10 md:p-14 space-y-5">
            <Field label="Your Name *">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Parent's name"
                className="input-base"
                required
              />
            </Field>
            <Field label="Contact Number *">
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 ..."
                className="input-base"
                required
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="input-base"
              />
            </Field>
            <Field label="Choose Programme">
              <select
                value={form.programme}
                onChange={(e) => setForm({ ...form, programme: e.target.value })}
                className="input-base"
              >
                <option>Playgroup</option>
                <option>Nursery</option>
                <option>Daycare</option>
                <option>Activity Hub</option>
              </select>
            </Field>
            <Field label="Message">
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your little one..."
                className="input-base resize-none"
              />
            </Field>

            <button
              type="submit"
              disabled={submitting}
              className="btn-pop w-full bg-accent text-accent-foreground shadow-pop-pink hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Enquiry →"}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .input-base {
          width: 100%;
          padding: 0.85rem 1.1rem;
          border-radius: 1rem;
          border: 2px solid hsl(var(--border));
          background: hsl(var(--background));
          font-family: inherit;
          font-size: 1rem;
          color: hsl(var(--foreground));
          transition: all 0.2s;
        }
        .input-base:focus {
          outline: none;
          border-color: hsl(var(--accent));
          box-shadow: 0 0 0 4px hsl(var(--accent) / 0.15);
        }
      `}</style>
    </section>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-sm font-bold mb-2 text-foreground">{label}</span>
    {children}
  </label>
);

const ContactRow = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 rounded-2xl bg-card flex items-center justify-center text-2xl shadow-soft">
      {icon}
    </div>
    <div>
      <div className="text-xs uppercase tracking-wider font-bold text-foreground/60">{label}</div>
      <div className="font-display font-semibold text-foreground">{value}</div>
    </div>
  </div>
);
