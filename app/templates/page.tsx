const templates = [
  { t: "Talking Head", d: "Classic presenter with subtle head movement." },
  { t: "Product Presenter", d: "Showcase products with scripted voiceover." },
  { t: "Onboarding Coach", d: "Guide new users with friendly instructions." },
  { t: "Help Bot", d: "Answer FAQs with a face your users trust." },
  { t: "News Anchor", d: "Deliver updates in a polished format." },
  { t: "Tutor", d: "Teach concepts with step‑by‑step narration." },
]

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold">Templates</h1>
        <p className="mt-4 text-muted-foreground">
          Start faster with curated presets—customize colors, framing and voice.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((tpl) => (
          <article key={tpl.t} className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="aspect-video w-full rounded-lg bg-gradient-to-br from-[#8A4DFF]/15 via-transparent to-[#FF4D8D]/20 mb-3" />
            <h3 className="font-semibold">{tpl.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{tpl.d}</p>
            <div className="mt-3">
              <a
                href="#"
                className="inline-flex items-center rounded-md bg-gradient-to-r from-[#8A4DFF] to-[#FF4D8D] px-3 py-1.5 text-xs font-medium text-white"
              >
                Use template
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
