"use client"

export function BenefitsGrid() {
  const items = [
    { title: "More conversions", desc: "Talking visuals lift engagement and clicks across pages and ads." },
    { title: "Ship faster", desc: "Skip complex editing—generate explainers in minutes." },
    { title: "Consistent quality", desc: "Voices, timing and exports stay on‑brand every time." },
    { title: "Works everywhere", desc: "Download MP4/WebM and post to any channel." },
  ]
  const gradients = [
    "linear-gradient(135deg, #8A4DFF, #FF4D8D)",
    "linear-gradient(135deg, #FF4D8D, #8A4DFF)",
    "linear-gradient(135deg, #8A4DFF, #FF4D8D)",
    "linear-gradient(135deg, #FF4D8D, #8A4DFF)",
  ]
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-4 md:px-6">
      {items.map((it, i) => (
        <div key={i} className="rounded-2xl p-1 shadow-sm" style={{ background: gradients[i] }}>
          <div className="h-full rounded-2xl bg-white p-5">
            <h4 className="text-sm font-semibold" style={{ color: "#1b1b1b" }}>
              {it.title}
            </h4>
            <p className="mt-2 text-sm text-[#1b1b1b]/80">{it.desc}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
