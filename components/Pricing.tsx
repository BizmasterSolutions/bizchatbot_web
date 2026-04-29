const plans = [
  {
    name: "Starter",
    price: "4,900",
    tagline: "Perfect for getting started.",
    features: ["1 WhatsApp number", "1,000 messages / month", "Auto-reply & FAQ bot", "Order taking via chat", "Email support", "7-day free trial"],
    cta: "Start free trial",
    href: "https://wa.me/94777960231?text=Hi%2C%20I%27d%20like%20the%20Starter%20plan%20free%20trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "9,900",
    tagline: "More power for growing businesses.",
    features: ["3 WhatsApp numbers", "5,000 messages / month", "Advanced AI conversations", "Order management & tracking", "Analytics dashboard", "Sinhala, Tamil & English", "Priority support", "7-day free trial"],
    cta: "Start free trial",
    href: "https://wa.me/94777960231?text=Hi%2C%20I%27d%20like%20the%20Pro%20plan%20free%20trial",
    popular: true,
  },
  {
    name: "Business",
    price: "24,900",
    tagline: "Unlimited scale for high-volume teams.",
    features: ["Unlimited WhatsApp numbers", "Unlimited messages", "Custom AI training", "CRM integration", "Dedicated account manager", "24/7 priority support", "Custom reporting", "Full onboarding & training"],
    cta: "Contact sales",
    href: "mailto:info@bizmastersolutions.lk?subject=Business%20Plan%20Enquiry",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-card scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
            Simple pricing,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              no surprises.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Every plan includes a <strong className="text-foreground">7-day free trial</strong>. No credit card required.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                plan.popular
                  ? "border-primary bg-background shadow-2xl"
                  : "border-border bg-background"
              }`}
              style={plan.popular ? { boxShadow: "0 0 40px 0 rgba(124,58,237,0.2)" } : {}}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                  <span
                    className="text-xs font-black text-white px-4 py-1.5 rounded-full uppercase tracking-widest"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
                  >
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-2">
                {plan.name}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-3xl sm:text-4xl font-black text-foreground">
                  LKR {plan.price}
                </span>
                <span className="text-muted-foreground text-sm">/mo</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
                {plan.tagline}
              </p>

              {/* Features list */}
              <ul className="space-y-3 flex-1 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={plan.href}
                target={plan.href.startsWith("http") ? "_blank" : undefined}
                rel={plan.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`block w-full text-center font-bold py-3.5 rounded-xl text-sm transition-all ${
                  plan.popular
                    ? "text-white hover:opacity-90"
                    : "border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
                style={plan.popular ? { background: "linear-gradient(135deg, #7c3aed, #6d28d9)" } : {}}
              >
                {plan.cta} →
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          All prices in LKR, billed monthly.{" "}
          <a href="mailto:info@bizmastersolutions.lk" className="text-primary hover:underline">
            Contact us
          </a>{" "}
          for annual discounts up to 20%.
        </p>
      </div>
    </section>
  );
}
