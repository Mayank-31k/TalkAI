"use client"

import Link from "next/link"

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 pt-10 md:pt-14">
      <div className="text-center">
        <h1 className="text-balance text-[38px] leading-tight font-extrabold tracking-tight md:text-6xl lg:text-7xl">
          <span className="block drop-shadow-[0_3px_0_rgba(0,0,0,0.20)]" style={{ color: "#1b1b1b" }}>
            Make Any Image Talk
          </span>
          <span className="relative mt-1 block">
            <span className="bg-gradient-to-r from-[#FF4D8D] to-[#8A4DFF] bg-clip-text text-transparent">
              {"Upload. Script. Speak."}
            </span>
            <UnderlineWave />
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-pretty text-base md:text-lg" style={{ color: "#343434" }}>
          Turn static pictures into engaging speaking videos. Upload an image, write your script, choose the resolution,
          and generate lifelike lip‑sync in minutes—no editing skills required.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <CTAButton />
        </div>
      </div>
    </section>
  )
}

function CTAButton() {
  return (
    <Link
      id="cta"
      href="#"
      className="inline-flex select-none items-center justify-center rounded-full border px-6 py-3 text-base font-semibold shadow-md transition-transform hover:scale-[1.02] active:scale-[0.99]"
      style={{
        borderColor: "#1b1b1b",
        color: "#ffffff",
        background: "linear-gradient(90deg, #FF4D8D 0%, #8A4DFF 100%)",
        boxShadow: "0 6px 0 #1b1b1b, 0 8px 20px rgba(0,0,0,0.20)",
      }}
    >
      Create Your Talking Image{" "}
      <span className="ml-2" aria-hidden>
        ↗
      </span>
      <span className="sr-only">Opens studio</span>
    </Link>
  )
}


function UnderlineWave() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[92%] h-8 w-[120%] -translate-x-1/2 md:h-9"
      viewBox="0 0 1200 120"
      fill="none"
    >
      <path
        d="M10 60c120 0 180-40 300-40s180 40 300 40 180-40 300-40 180 40 280 40"
        stroke="#FF4D8D"
        strokeWidth="8"
        strokeLinecap="round"
        filter="url(#d2)"
      />
      <path
        d="M10 62c120 0 180-40 300-40s180 40 300 40 180-40 300-40 180 40 280 40"
        stroke="#8A4DFF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <defs>
        <filter id="d2">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#1b1b1b" floodOpacity="0.25" />
        </filter>
      </defs>
    </svg>
  )
}
