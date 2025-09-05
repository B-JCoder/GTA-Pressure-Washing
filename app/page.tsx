"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { PricingSection } from "@/components/pricing-section"
import { AboutSection } from "@/components/about-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function GTAPressureWashingPage() {
  const [selectedService, setSelectedService] = useState("")

  const scrollToContact = (service = "") => {
    setSelectedService(service)
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onGetQuote={() => scrollToContact()} />
      <HeroSection onGetQuote={() => scrollToContact()} />
      <AboutSection />
      <ServicesSection onServiceSelect={scrollToContact} />
      <PricingSection />
      
      <TestimonialsSection />
      <ContactSection selectedService={selectedService} onServiceChange={setSelectedService} />
      <Footer />
    </div>
  )
}
