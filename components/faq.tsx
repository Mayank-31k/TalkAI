"use client"

export function FAQ() {
  const items = [
    {
      q: "Can I use any image?",
      a: "Yes. Photos, illustrations, and logos work. For best results, use a clear face or front-facing artwork.",
    },
    {
      q: "Which resolutions are supported?",
      a: "Export 720p, 1080p, or 4K. Higher resolutions take longer to render.",
    },
    {
      q: "Do you support multiple languages?",
      a: "Yes. Choose from multiple voices across 40+ languages and accents.",
    },
    {
      q: "Can I edit timing and pronunciation?",
      a: "Use the script editor to fine‑tune pacing, emphasis, and phonetic hints.",
    },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 md:px-0">
      <h2 className="mb-6 text-center text-2xl font-bold" style={{ color: "#1b1b1b" }}>
        Frequently asked questions
      </h2>
      <div className="space-y-3">
        {items.map((it, i) => (
          <details key={i} className="rounded-lg border bg-white p-4" style={{ borderColor: "#efefef" }}>
            <summary className="cursor-pointer select-none font-semibold">{it.q}</summary>
            <p className="mt-2 text-sm text-[#1b1b1b]/80">{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
