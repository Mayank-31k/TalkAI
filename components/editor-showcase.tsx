"use client"

export function EditorShowcase() {
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div
        className="relative overflow-hidden rounded-3xl border"
        style={{
          borderColor: "#efefef",
          background: "linear-gradient(135deg, rgba(138,77,255,0.16), rgba(255,77,141,0.16))",
          boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
        }}
      >
        <div className="grid gap-0 md:grid-cols-[220px_1fr_280px]">
          {/* Sidebar */}
          <aside className="border-r bg-white/80 p-4" style={{ borderColor: "#efefef" }}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "#1b1b1b" }}>
              Project
            </p>
            <nav className="space-y-2 text-sm">
              {["Uploads", "Scenes", "Voices", "Resolution"].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className="block rounded-md px-3 py-2 transition-colors"
                  style={
                    i === 0
                      ? { background: "linear-gradient(135deg, #FF4D8D, #8A4DFF)", color: "#fff" }
                      : { color: "#1b1b1b" }
                  }
                >
                  {item}
                </a>
              ))}
            </nav>
          </aside>

          {/* Canvas */}
          <section className="relative min-h-[360px] bg-white p-6">
            <div
              className="mx-auto aspect-video max-w-2xl overflow-hidden rounded-xl ring-1"
              style={{
                ringColor: "#efefef",
                background: "linear-gradient(135deg, #ECE3FF, #FFD7E7)",
              }}
            >
              {/* Fake talking image */}
              <div className="flex h-full items-center justify-center">
                <div className="relative h-28 w-28 rounded-full bg-white shadow">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #FF4D8D, #FF7A3D)",
                      opacity: 0.2,
                    }}
                  />
                  <div className="absolute left-1/2 top-1/2 h-2 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70" />
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-4 rounded-lg border bg-white p-3" style={{ borderColor: "#efefef" }}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color: "#1b1b1b" }}>
                  Timeline
                </span>
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ background: "#1b1b1b", color: "#fff" }}
                  >
                    Play
                  </button>
                  <button
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: "linear-gradient(135deg, #FF4D8D, #FF7A3D)",
                      color: "#fff",
                    }}
                  >
                    Generate
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-6 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-8 rounded-md"
                    style={{
                      background: i % 2 ? "#FFE8F1" : "#ECE3FF",
                      border: "1px solid #efefef",
                    }}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Inspector */}
          <aside className="border-l bg-white/80 p-4" style={{ borderColor: "#efefef" }}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "#1b1b1b" }}>
              Script
            </p>
            <textarea
              aria-label="Script editor"
              className="h-40 w-full rounded-md border p-3 text-sm outline-none"
              placeholder="Type what your image should say..."
              style={{ borderColor: "#efefef" }}
            />
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <label className="mb-1 block text-xs font-semibold">Voice</label>
                <select className="w-full rounded-md border px-2 py-1" style={{ borderColor: "#efefef" }}>
                  <option>Warm Female</option>
                  <option>Natural Male</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Resolution</label>
                <select className="w-full rounded-md border px-2 py-1" style={{ borderColor: "#efefef" }}>
                  <option>1080p</option>
                  <option>720p</option>
                  <option>4K</option>
                </select>
              </div>
            </div>
            <button
              className="mt-4 w-full rounded-full px-4 py-2 text-sm font-semibold shadow"
              style={{
                color: "#fff",
                background: "linear-gradient(135deg, #FF4D8D, #8A4DFF)",
                boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
              }}
            >
              Make Image Speak ↗
            </button>
          </aside>
        </div>

        <div className="px-6 pb-6 pt-4 text-center text-sm text-[#1b1b1b]/80">
          Upload any image, write your script, choose resolution—then generate lifelike speech in minutes.
        </div>
      </div>
    </div>
  )
}
