"use client"

type Tier = {
  name: string
  price: string
  desc: string
  features: string[]
  cta: string
  highlight?: boolean
}

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$0",
    desc: "100 seconds/month, basic voices",
    features: ["Upload any image", "Script up to 300 chars", "720p output", "Watermark"],
    cta: "Start free",
  },
  {
    name: "Creator",
    price: "$19",
    desc: "3,000 seconds/month, premium voices",
    features: ["HD/4K output", "Commercial use", "Priority queue", "Script library"],
    cta: "Subscribe",
    highlight: true,
  },
  {
    name: "Studio",
    price: "$69",
    desc: "12,000 seconds/month, advanced control",
    features: ["SSML + phonemes", "Webhooks", "Team seats", "Custom resolutions"],
    cta: "Contact sales",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" aria-label="Pricing plans" className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-10">
        <p className="text-xs font-semibold tracking-widest text-muted-foreground">PRICING</p>
        <h2 className="mt-2 text-balance text-3xl md:text-4xl font-extrabold">Simple, scalable pricing</h2>
        <p className="mt-3 text-muted-foreground">Pay for the talking time you need. Upgrade or downgrade anytime.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <article
            key={t.name}
            className={`rounded-xl border bg-card p-6 shadow-sm ${t.highlight ? "ring-2 ring-transparent" : ""}`}
            style={t.highlight ? { boxShadow: "0 10px 30px rgba(138,77,255,0.15)" } : undefined}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: "linear-gradient(135deg,#8A4DFF 0%,#FF4D8D 100%)" }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>

            <div className="mt-4 text-3xl font-extrabold">
              {t.price}
              <span className="text-base font-normal text-muted-foreground">/mo</span>
            </div>

            <ul className="mt-4 space-y-2 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: "linear-gradient(135deg,#8A4DFF,#FF4D8D)" }}
                  />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="/#pricing"
              className="mt-6 inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white"
              style={{ background: "linear-gradient(90deg,#8A4DFF 0%,#FF4D8D 100%)" }}
            >
              {t.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
