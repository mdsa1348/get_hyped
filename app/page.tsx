import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { SelectedWorkSection } from "@/components/selected-work-section"
import { ExpertiseSection } from "@/components/expertise-section"
import { WorkSection } from "@/components/work-section"
import { BrandsSection } from "@/components/brands-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="page-wrapper" suppressHydrationWarning>
      <Header />
      <main className="main-wrapper" suppressHydrationWarning>
        <Hero />
        <AboutSection />
        <ExpertiseSection />
        <SelectedWorkSection />
        <BrandsSection />
      </main>
      <Footer />
    </div>
  )
}
