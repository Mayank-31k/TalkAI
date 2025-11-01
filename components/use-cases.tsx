"use client"

export function UseCases() {
  const categories = [
    { name: "Marketing", items: ["Feature teasers", "Product tours", "Promo stories"] },
    { name: "Support", items: ["How‑to replies", "FAQ explainers", "Changelog briefs"] },
    { name: "Education", items: ["Course intros", "Lesson recaps", "Language practice"] },
    { name: "Social", items: ["Memes that talk", "Reels/Shorts", "VTuber avatars"] },
  ]

  const iconCycle = [
    {
      src: "/megaphone-marketing-icon-purple-pink.jpg",
      alt: "Megaphone icon",
    },
    {
      src: "/lifebuoy-support-help-icon-purple-pink.jpg",
      alt: "Support lifebuoy icon",
    },
    {
      src: "/graduation-cap-education-icon-purple-pink.jpg",
      alt: "Graduation cap icon",
    },
    {
      src: "/play-button-social-video-icon-purple-pink.jpg",
      alt: "Play button icon",
    },
  ]

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-[220px_1fr] md:px-6">
      <ul className="rounded-xl border bg-white p-3 text-sm" style={{ borderColor: "#efefef" }}>
        {categories.map((c, i) => (
          <li
            key={c.name}
            className="mb-1 rounded-md px-3 py-2"
            style={
              i === 0
                ? { background: "linear-gradient(135deg, #FF4D8D, #8A4DFF)", color: "#fff" }
                : { color: "#1b1b1b" }
            }
          >
            {c.name}
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {categories
          .flatMap((c) => c.items)
          .map((item, i) => {
            const icon = iconCycle[i % iconCycle.length]
            return (
              <div
                key={i}
                className="rounded-xl border bg-white p-4"
                style={{ borderColor: "#efefef", boxShadow: "0 10px 24px rgba(0,0,0,0.06)" }}
              >
                <img
                  src={icon.src || "/placeholder.svg"}
                  alt={icon.alt}
                  className="mb-3 h-9 w-9 rounded-md object-cover"
                />
                <p className="text-sm font-semibold" style={{ color: "#1b1b1b" }}>
                  {item}
                </p>
                <p className="mt-1 text-sm text-[#1b1b1b]/70">
                  Create a short talking visual to explain, announce, or delight—ready for any platform.
                </p>
              </div>
            )
          })}
      </div>
    </div>
  )
}
