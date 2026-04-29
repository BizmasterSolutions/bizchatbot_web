const testimonials = [
  {
    avatar: "AP",
    name: "Ashan Perera",
    handle: "Ashan's Electronics · Colombo",
    text: "I was spending 4 hours every day just answering the same WhatsApp questions. Now the bot handles everything automatically and my sales are up 40%. Best decision I've made for the business.",
    stars: 5,
  },
  {
    avatar: "PW",
    name: "Priya Wickramasinghe",
    handle: "Lanka Fashion Hub · Kandy",
    text: "My customers get instant replies at 2am and they love it. The AI handles custom orders perfectly. BIZmaster's team was incredibly helpful from day one.",
    stars: 5,
  },
  {
    avatar: "MF",
    name: "Mohamed Farzan",
    handle: "Farzan Foods · Galle",
    text: "It understands Sinhala and English and switches mid-conversation. We went from missing orders to processing them 24/7. Worth every rupee.",
    stars: 5,
  },
  {
    avatar: "SR",
    name: "Samanthi Rajapaksa",
    handle: "SR Boutique · Negombo",
    text: "I had no idea how to set it up but the team handled everything. Within a week I had a bot taking orders while I slept. My WhatsApp inbox is no longer overwhelming.",
    stars: 5,
  },
  {
    avatar: "DK",
    name: "Dinesh Kumara",
    handle: "DK Auto Parts · Matara",
    text: "Our customers ask very technical questions about car parts. I was surprised how well the AI handles them. It even upsells related products. Genuinely impressive.",
    stars: 5,
  },
  {
    avatar: "NJ",
    name: "Nisha Jayawardena",
    handle: "Nisha's Cakes · Colombo",
    text: "Custom cake orders are complicated — flavours, sizes, designs, delivery dates. The bot collects all the info and I just confirm. Saves me hours every single day.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
            Sri Lankan businesses{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              already winning.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Join 500+ businesses across Sri Lanka that use BIZmaster AI to close
            more sales automatically.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:balance]">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="break-inside-avoid mb-4 bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-foreground text-sm leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
