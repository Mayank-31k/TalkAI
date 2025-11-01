"use client"

export function NotificationMockups() {
  return (
    <div className="relative mx-auto max-w-6xl px-4 md:px-6">
      {/* Background panel behind the cards */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-52 w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-3xl"
        style={{
          background: "linear-gradient(135deg, rgba(255,122,61,0.25) 0%, rgba(255,77,141,0.25) 100%)",
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.5), 0 10px 40px rgba(0,0,0,0.15)",
        }}
      />

      <div className="relative grid grid-cols-1 items-end gap-6 md:grid-cols-3">
        <CardMock
          title="1. Upload any image"
          caption="Portraits, mascots, illustrations—PNG or JPG."
          icon="/camera-icon.png"
          className="md:translate-y-8"
          primaryLink="Upload"
        />
        <CardMock
          title="2. Write the script"
          caption="Paste your text, pick a voice & language."
          icon="/script-icon.jpg"
          primaryLink="Open editor"
          secondaryLink="Preview voice"
        />
        <CardMock
          title="3. Choose resolution"
          caption="Export 720p, 1080p, or crystal‑clear 4K."
          icon="/resolution-icon.jpg"
          className="md:translate-y-10"
          primaryLink="Generate video"
          secondaryLink="See examples"
        />
      </div>
    </div>
  )
}

function CardMock({
  title,
  caption,
  icon,
  primaryLink,
  secondaryLink,
  className,
}: {
  title: string
  caption: string
  icon: string
  primaryLink?: string
  secondaryLink?: string
  className?: string
}) {
  return (
    <div
      className={`rounded-2xl border bg-white p-4 shadow-xl ${className ?? ""}`}
      style={{
        borderColor: "#f3f3f3",
        boxShadow: "0 10px 0 #2020200d, 0 20px 35px rgba(0,0,0,0.20)",
      }}
    >
      <div className="flex items-start gap-3">
        <img src={icon || "/placeholder.svg"} alt="" className="mt-0.5 h-6 w-6 rounded" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold" style={{ color: "#1b1b1b" }}>
            {title}
          </p>
          <p className="mt-1 text-sm text-[#292929]/70">{caption}</p>
          {(primaryLink || secondaryLink) && (
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              {primaryLink && (
                <a href="#" className="font-semibold" style={{ color: "#FF4D8D" }}>
                  {primaryLink}
                </a>
              )}
              {secondaryLink && (
                <a href="#" className="text-[#1b1b1b]/70 hover:text-[#1b1b1b]">
                  {secondaryLink}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
