"use client"

const stars = Array.from({ length: 5 })

export function Testimonials() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-3">
      {[
        {
          avatar: "/diverse-group-avatars.png",
          name: "Aisha",
          quote: "The lip‑sync looks natural—even with hand‑drawn avatars. Our watch time doubled.",
        },
        {
          avatar: "/pandoran-bioluminescent-forest.png",
          name: "Ravi",
          quote: "We ship product updates as short talking images. It’s 10x faster than editing video.",
        },
        {
          avatar: "/diverse-group-avatars.png",
          name: "Jamal",
          quote: "Multi‑language voices are a game changer for our support tutorials.",
        },
      ].map((t, i) => (
        <figure key={i} className="text-center">
          <img
            src={t.avatar || "/placeholder.svg"}
            alt={`${t.name} avatar`}
            className="mx-auto mb-3 h-14 w-14 rounded-full ring-2 ring-white shadow"
          />
          <div className="mb-2 flex items-center justify-center gap-1">
            {stars.map((_, s) => (
              <svg
                key={s}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="#8A4DFF"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.137 3.5a1 1 0 00.95.69h3.68c.967 0 1.371 1.24.588 1.81l-2.98 2.166a1 1 0 00-.363 1.118l1.137 3.5c.3.921-.755 1.688-1.54 1.118l-2.98-2.166a1 1 0 00-1.176 0l-2.98 2.166c-.784.57-1.838-.197-1.539-1.118l1.136-3.5a1 1 0 00-.362-1.118L2.694 8.927c-.783-.57-.379-1.81.588-1.81h3.68a1 1 0 00.951-.69l1.136-3.5z" />
              </svg>
            ))}
            <span className="sr-only">5 out of 5 stars</span>
          </div>
          <blockquote className="mx-auto max-w-xs text-sm leading-relaxed" style={{ color: "#1b1b1b" }}>
            “{t.quote}”
          </blockquote>
        </figure>
      ))}
    </div>
  )
}
