const steps = [
  {
    number: "01",
    icon: "💬",
    title: "Customer messages you",
    description:
      "Your customer sends a message to your WhatsApp Business number — any time of day or night.",
    color: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/30",
  },
  {
    number: "02",
    icon: "🧠",
    title: "I understand instantly",
    description:
      "I read and understand exactly what the customer needs in under 1 second — no delays.",
    color: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/30",
  },
  {
    number: "03",
    icon: "💡",
    title: "I answer questions",
    description:
      "I provide accurate product info, pricing, availability, and FAQs just like a human sales agent.",
    color: "from-indigo-500/20 to-indigo-500/5",
    border: "border-indigo-500/30",
  },
  {
    number: "04",
    icon: "📦",
    title: "I take the order",
    description:
      "Customers place orders directly in the chat. I collect every detail, confirm, and process the sale.",
    color: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/30",
  },
  {
    number: "05",
    icon: "🔔",
    title: "I follow up",
    description:
      "I automatically re-engage leads, send reminders, and confirm deliveries to maximise every sale.",
    color: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/30",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-card scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
            From first message to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              closed sale.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            I handle every step automatically. Your team focuses on growing the business.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`relative rounded-2xl border bg-linear-to-b ${step.color} ${step.border} p-6 flex flex-col items-center text-center hover:scale-[1.02] transition-transform`}
            >
              {/* Number badge */}
              <span className="absolute top-4 right-4 text-xs font-black text-muted-foreground/40">
                {step.number}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center text-2xl mb-4 shadow-sm">
                {step.icon}
              </div>

              <h3 className="font-bold text-foreground text-sm mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Connector hint */}
        <div className="hidden lg:flex items-center justify-center gap-2 mt-6 text-xs text-muted-foreground">
          <span>Each step flows into the next</span>
          <span>→</span>
          <span>100% automated</span>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/94777960231?text=Hi%2C%20I%27d%20like%20to%20see%20a%20demo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-base px-8 py-3.5 rounded-xl text-white hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
          >
            See a Live Demo →
          </a>
        </div>
      </div>
    </section>
  );
}
