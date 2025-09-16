"use client"

import { useState } from "react"
import { LogoLoadingScreen } from "@/components/logo-loading-screen"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SlideshowSection } from "@/components/slideshow-section"
import { ServicesSection } from "@/components/services-section"
import { FeaturesCarousel } from "@/components/features-carousel"
import { PortfolioSection } from "@/components/portfolio-section"
import { AboutSection } from "@/components/about-section"
import { TeamSection } from "@/components/team-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  const [showLoading, setShowLoading] = useState(true)

  const handleLoadingComplete = () => {
    setShowLoading(false)
  }

  return (
    <>
      {showLoading && <LogoLoadingScreen onComplete={handleLoadingComplete} />}

      {!showLoading && (
        <main className="min-h-screen">
          <Header />
          <HeroSection />
          <SlideshowSection />
          <ServicesSection />
          <FeaturesCarousel />
          <PortfolioSection />
          <AboutSection />
          <TeamSection />
          <TestimonialsSection />
          <ContactSection />
          <Footer />
        </main>
      )}
    </>
  )
}
