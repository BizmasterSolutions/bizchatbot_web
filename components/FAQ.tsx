const faqs = [
  {
    q: "Do I need technical knowledge to set it up?",
    a: "None at all. Our team trains the AI on your products, services, and pricing and has you live in under 5 minutes. You just provide the information — we handle everything else.",
  },
  {
    q: "Can I customise what the bot says?",
    a: "Yes. The more you train it, the smarter it gets. You can add products, pricing, promotions, FAQs, and custom responses at any time through a simple interface.",
  },
  {
    q: "What if the bot can't answer a question?",
    a: "It recognises when a question is outside its knowledge and hands it off to you instantly with a WhatsApp notification. No customer ever gets left without help.",
  },
  {
    q: "Does it work with regular WhatsApp or Business?",
    a: "It works with WhatsApp Business accounts. If you don't have one yet, we guide you through the quick setup as part of onboarding — it only takes a few minutes.",
  },
  {
    q: "Is my customer data secure?",
    a: "Yes. All conversations are fully encrypted and your data is never shared with third parties. We follow strict privacy and data security standards.",
  },
  {
    q: "Can I try before I buy?",
    a: "Every plan comes with a 7-day free trial, no credit card required. Experience the full product before committing to anything.",
  },
  {
    q: "Do you support Sinhala and Tamil?",
    a: "Yes. The AI handles Sinhala, Tamil, and English — and switches mid-conversation based on how the customer writes. No configuration needed.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, anytime. No contracts, no cancellation fees. Cancel directly from your dashboard whenever you like.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-card scroll-mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
            Got questions?{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              We have answers.
            </span>
          </h2>
          <p className="text-muted-foreground">
            Still not sure?{" "}
            <a
              href="https://wa.me/94777960231"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              Chat with us on WhatsApp ↗
            </a>
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group bg-background border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-semibold text-foreground group-hover:text-primary transition-colors text-sm sm:text-base">
                <span>{faq.q}</span>
                <span className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-muted-foreground group-open:rotate-45 group-open:border-primary group-open:text-primary transition-all shrink-0 text-lg leading-none">
                  +
                </span>
              </summary>
              <div className="px-6 pb-5 border-t border-border pt-4">
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
