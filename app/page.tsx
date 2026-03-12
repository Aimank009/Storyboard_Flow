import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CrewSection } from "@/components/crew-section"
import { WorkflowSection } from "@/components/workflow-section"
import { ShowreelSection } from "@/components/showreel-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <AnimatedBackground />
      <Navbar />
      <HeroSection />
      <CrewSection />
      <WorkflowSection />
      <ShowreelSection />
      <Footer />
    </main>
  )
}
