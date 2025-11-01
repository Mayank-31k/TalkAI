import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Hero } from "@/components/hero"
import { Testimonials } from "@/components/testimonials"
import { FeatureGrid } from "@/components/feature-grid"
import { EditorShowcase } from "@/components/editor-showcase"
import { FAQ } from "@/components/faq"
import { ValueIcons } from "@/components/value-icons"
import { SplitEditor } from "@/components/split-editor"
import { UseCases } from "@/components/use-cases"
import { BenefitsGrid } from "@/components/benefits-grid"
import { ImageGallery } from "@/components/image-gallery"
import { PricingSection } from "@/components/pricing-section"

export default async function Page() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }
  return (
    <div className="min-h-dvh">
      <main
        className="relative"
        style={{
          background:
            "radial-gradient(1200px 600px at 10% 10%, rgba(255,77,141,0.18) 0%, rgba(255,77,141,0.06) 40%, transparent 70%), radial-gradient(1000px 600px at 90% 15%, rgba(138,77,255,0.18) 0%, rgba(138,77,255,0.06) 40%, transparent 70%), linear-gradient(180deg, #fff 0%, #fff 100%)",
        }}
      >
        <Hero />

        <section aria-label="Quick values" className="py-8 md:py-10">
          <ValueIcons />
        </section>

        <section aria-label="Feature highlights" className="py-10 md:py-14">
          <FeatureGrid />
        </section>

        <section aria-label="Simplest editor" className="py-10 md:py-14">
          <SplitEditor />
        </section>

        <section aria-label="Editor showcase" className="py-8 md:py-12">
          <EditorShowcase />
        </section>

        <section aria-label="Workflow gallery" className="py-8 md:py-12">
          <ImageGallery />
        </section>

        <section aria-label="Use cases" className="py-10 md:py-14">
          <UseCases />
        </section>

        <section aria-label="Benefits" className="py-8 md:py-12">
          <BenefitsGrid />
        </section>

        <section aria-label="Pricing on home" className="py-8 md:py-12">
          <PricingSection />
        </section>

        <section aria-label="Social proof" className="py-8 md:py-12">
          <Testimonials />
        </section>

        <section aria-label="FAQ" className="py-10 md:py-16">
          <FAQ />
        </section>
      </main>
    </div>
  )
}
