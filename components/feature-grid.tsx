"use client"

export function FeatureGrid() {
  const features = [
    {
      title: "Realistic Lip‑Sync",
      desc: "Studio‑grade mouth movement that adapts to any face or illustration.",
      imgSrc: "/lip-sync-mouth-icon-purple-pink.jpg",
      imgAlt: "Lip‑sync mouth icon",
    },
    {
      title: "Voices & Languages",
      desc: "Choose from multiple voices. Support for 40+ languages and accents.",
      imgSrc: "/voice-globe-language-icon-purple-pink.jpg",
      imgAlt: "Voice and languages icon",
    },
    {
      title: "Script Editor",
      desc: "Inline writing, timing tweaks, and pronunciation controls.",
      imgSrc: "/script-editor-pencil-icon-purple-pink.jpg",
      imgAlt: "Script editor icon",
    },
    {
      title: "4K Export",
      desc: "Pick 720p, 1080p, or 4K for crisp social or product demos.",
      imgSrc: "/4k-monitor-display-icon-purple-pink.jpg",
      imgAlt: "4K display icon",
    },
  ]

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-4 md:px-6">
      {features.map((f, i) => (
        <div key={i} className="rounded-xl border bg-white p-5 shadow-sm" style={{ borderColor: "#f1f1f1" }}>
          <img src={f.imgSrc || "/placeholder.svg"} alt={f.imgAlt} className="mb-3 h-9 w-9 rounded-md object-cover" />
          <h3 className="text-sm font-semibold" style={{ color: "#1b1b1b" }}>
            {f.title}
          </h3>
          <p className="mt-2 text-sm text-[#1b1b1b]/70">{f.desc}</p>
        </div>
      ))}
    </div>
  )
}
