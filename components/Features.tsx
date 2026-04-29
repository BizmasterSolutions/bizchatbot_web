"use client";

const features = [
  { icon: "⚡", title: "Instant auto-reply", description: "Responds to every WhatsApp message in under 1 second — 24 hours a day, 7 days a week, 365 days a year." },
  { icon: "🧠", title: "Human-like conversations", description: "Understands context and tone. Customers won't know they're talking to an AI — it feels completely natural." },
  { icon: "📦", title: "Takes orders in chat", description: "Captures order details, confirms availability, and processes the sale entirely inside WhatsApp." },
  { icon: "🔔", title: "Smart follow-ups", description: "Automatically re-engages leads, sends delivery reminders, and nurtures repeat customers." },
  { icon: "🌐", title: "Sinhala, Tamil & English", description: "Switches languages naturally based on how the customer writes — no setup or configuration needed." },
  { icon: "📊", title: "Sales analytics", description: "Track conversations, orders, and conversions in a clean dashboard. Know exactly what's working." },
  { icon: "🔗", title: "CRM integration", description: "Syncs with Google Sheets, popular CRMs, and custom pipelines to keep your data organised." },
  { icon: "⚙️", title: "5-minute setup", description: "No code, no technical knowledge needed. Our team trains the AI on your business and goes live fast." },
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 bg-background scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
            Everything you need to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              sell on WhatsApp.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            BIZmaster AI is packed with everything a business needs to convert
            WhatsApp conversations into real revenue.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:bg-card transition-all cursor-default"
              style={{ boxShadow: "0 0 0 0 transparent", transition: "box-shadow 0.2s, border-color 0.2s" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 24px 0 rgba(124,58,237,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 0 transparent";
              }}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-xl mb-4 group-hover:bg-primary/20 transition-colors">
                {f.icon}
              </div>
              <h3 className="font-bold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">
                {f.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>

        {/* Powered by badge */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg shrink-0">🏢</div>
            <div>
              <p className="font-bold text-foreground text-sm">Powered by BIZmaster Solutions</p>
              <p className="text-muted-foreground text-xs mt-0.5">
                Sri Lanka&apos;s leading AI &amp; business solutions provider — strategy, tech, marketing &amp; more.
              </p>
            </div>
          </div>
          <a
            href="https://bizmastersolutions.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-bold text-primary border border-primary/40 px-5 py-2.5 rounded-lg hover:bg-primary hover:text-white hover:border-primary transition-colors"
          >
            Visit bizmastersolutions.lk ↗
          </a>
        </div>
      </div>
    </section>
  );
}
