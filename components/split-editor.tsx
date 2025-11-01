"use client"

export function SplitEditor() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-6">
      <div
        className="relative overflow-hidden rounded-2xl p-6"
        style={{
          background: "linear-gradient(135deg, rgba(138,77,255,0.22), rgba(255,77,141,0.22))",
          boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
        }}
      >
        <div className="rounded-xl border bg-white p-4" style={{ borderColor: "#efefef" }}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Talking Image Editor</span>
            <span className="h-2 w-2 rounded-full" style={{ background: "#FF4D8D" }} />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-md"
                style={{
                  background: i % 2 ? "#ECE3FF" : "#FFE8F1",
                  border: "1px solid #efefef",
                }}
              />
            ))}
          </div>
        </div>
        <div
          className="pointer-events-none absolute -bottom-4 left-8 w-40 rounded-xl border bg-white p-3 text-xs shadow"
          style={{ borderColor: "#efefef" }}
        >
          “Welcome aboard!” — speaking preview
        </div>
      </div>

      <div>
        <h3 className="text-pretty text-2xl font-bold" style={{ color: "#1b1b1b" }}>
          The simplest Talking Image Studio.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#1b1b1b]/80">
          Import an image, write the script, select voice & resolution. Our editor keeps everything in one clean view so
          you can preview, tweak timing and export in seconds.
        </p>
        <ul className="mt-4 space-y-2 text-sm">
          {["Inline script editing with phonetic hints", "Instant lip‑sync preview", "720p / 1080p / 4K exports"].map(
            (li, i) => (
              <li key={i} className="flex items-center gap-2">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ background: i % 2 ? "#8A4DFF" : "#FF4D8D" }}
                  aria-hidden
                />
                <span>{li}</span>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  )
}
