"use client"

export function ValueIcons() {
  const items = [
    {
      title: "Upload any image",
      desc: "Photos, logos or illustrations.",
      imgSrc: "/upload-cloud-icon-purple-pink.jpg",
      imgAlt: "Upload cloud icon",
    },
    {
      title: "Write the script",
      desc: "Control timing & emphasis.",
      imgSrc: "/pencil-script-editor-icon-purple-pink.jpg",
      imgAlt: "Pencil script editor icon",
    },
    {
      title: "Pick resolution",
      desc: "720p • 1080p • 4K.",
      imgSrc: "/monitor-hd-4k-icon-purple-pink.jpg",
      imgAlt: "Monitor HD/4K icon",
    },
    {
      title: "Multi‑language",
      desc: "40+ voices & accents.",
      imgSrc: "/globe-voice-languages-icon-purple-pink.jpg",
      imgAlt: "Globe and voice icon",
    },
  ]

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-4 md:px-6">
      {items.map((it, i) => (
        <div key={i} className="rounded-xl border bg-white p-5" style={{ borderColor: "#efefef" }}>
          <img src={it.imgSrc || "/placeholder.svg"} alt={it.imgAlt} className="mb-3 h-9 w-9 rounded-md object-cover" />
          <p className="text-sm font-semibold" style={{ color: "#1b1b1b" }}>
            {it.title}
          </p>
          <p className="mt-1 text-sm text-[#1b1b1b]/70">{it.desc}</p>
        </div>
      ))}
    </div>
  )
}
