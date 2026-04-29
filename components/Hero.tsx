export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Purple glow blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 left-0 w-72 h-72 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 md:pt-24 md:pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left column ─────────────────────── */}
          <div className="flex-1 text-center lg:text-left">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
              AI WhatsApp Sales Agent · Sri Lanka
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-foreground mb-6">
              Turn WhatsApp into<br />
              your{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 50%, #6d28d9 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                24/7 AI Sales
              </span>
              <br />
              Agent
            </h1>

            {/* Sub */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              BIZmaster AI replies instantly, answers questions, takes orders, and follows
              up — all on autopilot. Never miss another sale, even while you sleep.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-7">
              <a
                href="https://wa.me/94777960231?text=Hi%2C%20I%27d%20like%20to%20start%20my%20free%20trial"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 font-bold text-base px-8 py-3.5 rounded-xl text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
              >
                <WaIcon className="w-5 h-5" />
                Start Free Trial
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 font-semibold text-base px-8 py-3.5 rounded-xl border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                See How It Works
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
              {["No credit card required", "Setup in 5 minutes", "Cancel anytime"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right column: phone ─────────────── */}
          <div className="shrink-0 flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>

      {/* ── Stats strip ─────────────────────────── */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 divide-x divide-border">
          {[
            { v: "500+",  l: "Businesses using BIZmaster AI" },
            { v: "2M+",   l: "Messages automated monthly" },
            { v: "4.9 ★", l: "Average customer rating" },
            { v: "< 1s",  l: "AI response time" },
          ].map(({ v, l }) => (
            <div key={l} className="py-6 px-6 text-center">
              <p className="text-2xl font-black text-primary">{v}</p>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Phone mockup ───────────────────────────────── */
function PhoneMockup() {
  return (
    <div className="relative" style={{ width: 300 }}>
      {/* Outer phone */}
      <div className="bg-gray-950 rounded-[2.75rem] p-[10px] shadow-2xl ring-1 ring-white/10">
        <div
          className="rounded-[2.25rem] overflow-hidden"
          style={{ background: "#e5ddd5", height: 590 }}
        >
          {/* WA header */}
          <div
            className="flex items-center px-4 py-3 gap-3"
            style={{ background: "#075E54" }}
          >
            <svg className="w-5 h-5 text-white opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: "#25D366" }}>
              BM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">BIZmaster AI</p>
              <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.65)" }}>online</p>
            </div>
            <svg className="w-5 h-5 text-white opacity-80" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
          </div>

          {/* Chat */}
          <div className="p-3 space-y-2.5">
            <div className="flex justify-center">
              <span className="text-[10px] px-3 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.55)", color: "#666" }}>
                TODAY
              </span>
            </div>

            {/* Customer */}
            <Bubble from="user" time="9:41 ✓✓">
              Hi, need info about your AI services 👋
            </Bubble>

            {/* Bot */}
            <Bubble from="bot" time="9:41">
              👋 Hello! Welcome to <strong>BIZmaster Solutions!</strong>
              <br /><br />
              I can help you with:<br />
              🤖 AI &amp; Tech Solutions<br />
              📱 Digital Marketing<br />
              📊 Business Strategy<br />
              ⚖️ Legal &amp; Finance
              <br /><br />
              What can I help you with today?
            </Bubble>

            {/* Customer */}
            <Bubble from="user" time="9:42 ✓✓">
              Tell me about WhatsApp AI pricing
            </Bubble>

            {/* Bot */}
            <Bubble from="bot" time="9:42">
              🚀 <strong>Our AI Plans:</strong>
              <br /><br />
              💼 <strong>Starter</strong> — LKR 4,900/mo<br />
              ✓ 1 number · 1,000 messages
              <br /><br />
              ⚡ <strong>Pro</strong> — LKR 9,900/mo<br />
              ✓ 3 numbers · 5,000 messages
              <br /><br />
              Ready to start your free trial? 🎉
            </Bubble>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -right-5 top-16 bg-card border border-border rounded-2xl shadow-xl px-3 py-2 text-xs font-semibold text-foreground whitespace-nowrap flex items-center gap-1.5">
        <span className="text-[#25D366] text-base">●</span>
        Replied in 0.3s
      </div>
      <div className="absolute -left-5 bottom-28 bg-card border border-border rounded-2xl shadow-xl px-3 py-2 text-xs font-semibold text-foreground whitespace-nowrap">
        📦 Order confirmed!
      </div>
      <div className="absolute -right-4 bottom-16 bg-primary/10 border border-primary/30 rounded-2xl shadow-lg px-3 py-2 text-xs font-semibold text-primary whitespace-nowrap">
        🔔 Follow-up sent
      </div>
    </div>
  );
}

function Bubble({
  from,
  time,
  children,
}: {
  from: "user" | "bot";
  time: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className="rounded-xl px-3 py-2 max-w-[225px] shadow-sm"
        style={{
          background: from === "user" ? "#DCF8C6" : "#ffffff",
          borderRadius: from === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
        }}
      >
        <p className="text-gray-800 text-[11px] leading-relaxed">{children}</p>
        <p className="text-[9px] text-right mt-0.5" style={{ color: "#aaa" }}>{time}</p>
      </div>
    </div>
  );
}

/* ── Icons ──────────────────────────────────────── */
function WaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function Check({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
