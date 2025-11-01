export default function Page() {
  const steps = [
    { n: 1, t: "Upload image", d: "Use any portrait or product photo. We auto-detect faces." },
    { n: 2, t: "Write the script", d: "Type or paste text—use SSML for emphasis and pacing." },
    { n: 3, t: "Choose resolution", d: "Square, vertical, landscape—HD to 4K." },
    { n: 4, t: "Generate & share", d: "Preview, export, and share a link or embed anywhere." },
  ]
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold">How it works</h1>
        <p className="mt-4 text-muted-foreground">A simple 4‑step flow to turn any image into a speaking video.</p>
      </header>

      <ol className="grid gap-6 md:grid-cols-2">
        {steps.map((s) => (
          <li key={s.n} className="rounded-xl border bg-card p-6">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#8A4DFF] to-[#FF4D8D] text-white font-bold">
              {s.n}
            </div>
            <h3 className="text-lg font-semibold">{s.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
          </li>
        ))}
      </ol>
    </main>
  )
}
