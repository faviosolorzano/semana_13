import { useEffect, useState } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import Navbar from "@/components/sections/Navbar"
import HeroSection from "@/components/sections/HeroSection"
import StatsSection from "@/components/sections/StatsSection"
import CharactersSection from "@/components/sections/CharactersSection"
import SagasSection from "@/components/sections/SagasSection"
import TransformationsSection from "@/components/sections/TransformationsSection"
import FooterSection from "@/components/sections/FooterSection"

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <TooltipProvider delayDuration={300}>
      <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
        <Navbar scrolled={scrolled} />
        <HeroSection />
        <StatsSection />
        <CharactersSection />
        <SagasSection />
        <TransformationsSection />
        <FooterSection />
      </div>
    </TooltipProvider>
  )
}

export default App
