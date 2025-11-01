"use client"

export function ImageGallery() {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            See your image speak in seconds
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Upload any image, write the script, choose the resolution — we turn it into a talking video.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1 */}
          <figure
            className="group rounded-xl overflow-hidden border bg-card shadow-sm"
            style={{ borderColor: "#efefef" }}
          >
            <img
              src="/images/speaking-avatar-1.jpg"
              alt="Upload any image — portrait example"
              className="aspect-square w-full object-cover group-hover:scale-[1.02] transition-transform"
            />
            <figcaption className="p-4">
              <h3 className="font-semibold text-foreground">1. Upload any image</h3>
              <p className="text-sm text-muted-foreground">
                PNG, JPG or WEBP. Works great with product shots or headshots.
              </p>
            </figcaption>
          </figure>

          {/* Card 2 */}
          <figure
            className="group rounded-xl overflow-hidden border bg-card shadow-sm"
            style={{ borderColor: "#efefef" }}
          >
            <img
              src="/images/showcase-ui.jpg"
              alt="Write your script in our editor"
              className="aspect-square w-full object-cover group-hover:scale-[1.02] transition-transform"
            />
            <figcaption className="p-4">
              <h3 className="font-semibold text-foreground">2. Write your script</h3>
              <p className="text-sm text-muted-foreground">
                Paste text or upload SRT. Choose voice, speed, and emotion.
              </p>
            </figcaption>
          </figure>

          {/* Card 3 */}
          <figure
            className="group rounded-xl overflow-hidden border bg-card shadow-sm"
            style={{ borderColor: "#efefef" }}
          >
            <img
              src="/images/output-sample-1.jpg"
              alt="Choose export resolution"
              className="aspect-square w-full object-cover group-hover:scale-[1.02] transition-transform"
            />
            <figcaption className="p-4">
              <h3 className="font-semibold text-foreground">3. Pick resolution</h3>
              <p className="text-sm text-muted-foreground">
                Square, vertical, or landscape in 720p–4K. Perfect for every platform.
              </p>
            </figcaption>
          </figure>

          {/* Card 4 */}
          <figure
            className="group rounded-xl overflow-hidden border bg-card shadow-sm"
            style={{ borderColor: "#efefef" }}
          >
            <img
              src="/images/output-sample-2.jpg"
              alt="Generate a talking image"
              className="aspect-square w-full object-cover group-hover:scale-[1.02] transition-transform"
            />
            <figcaption className="p-4">
              <h3 className="font-semibold text-foreground">4. Generate & share</h3>
              <p className="text-sm text-muted-foreground">One click to render. Download or share a link instantly.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
