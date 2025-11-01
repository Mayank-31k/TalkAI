export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance">
          Powerful features for talking images
        </h1>
        <p className="mt-4 text-muted-foreground">
          Upload any image, write your script, choose the resolution—then let your image speak with studio‑grade
          lip‑sync.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Upload any face", d: "PNG, JPG and WebP are supported with smart face detection.", i: "👤" },
          { t: "Script editor", d: "Paste or type your lines; supports SSML for emphasis and pauses.", i: "✍️" },
          { t: "HD/4K outputs", d: "Choose square, vertical or landscape up to 4K.", i: "🖼️" },
          { t: "Multilingual voices", d: "Dozens of languages and accents with lifelike prosody.", i: "🌍" },
          { t: "Template presets", d: "Talking head, product presenter, onboarding coach and more.", i: "🎛️" },
          { t: "Share & embed", d: "Export MP4/WebM or embed directly in your app.", i: "🔗" },
        ].map((f) => (
          <div key={f.t} className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8A4DFF] to-[#FF4D8D] text-white">
              <span aria-hidden>{f.i}</span>
              <span className="sr-only">{f.t}</span>
            </div>
            <h3 className="text-lg font-semibold">{f.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
