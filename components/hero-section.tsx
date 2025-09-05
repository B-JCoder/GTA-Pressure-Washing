"use client"

import { Button } from "@/components/ui/button"
import { Star, CheckCircle, Phone, ArrowRight, Sparkles } from "lucide-react"

interface HeroSectionProps {
  onGetQuote: () => void
}

export function HeroSection({ onGetQuote }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden "
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/professional-pressure-washing-driveway-cleaning-in.jpg"
          alt="Professional pressure washing background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 sm:right-20 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-56 sm:w-72 md:w-80 h-56 sm:h-72 md:h-80 bg-white/10 rounded-full blur-2xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      {/* Centered Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          {/* Badge */}
          <div className="flex items-center justify-center space-x-2 bg-black/60 backdrop-blur-md border border-white/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full w-fit mx-auto mb-4 shadow-2xl">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white">
              Professional Cleaning Services
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)" }}
          >
            Keeping Our Community{" "}
            <span className=" text-blue-400">
              Sparkling
            </span>
          </h1>

          {/* Description */}
          <p
            className="text-sm sm:text-base lg:text-lg text-gray-100 leading-relaxed max-w-2xl sm:max-w-3xl mx-auto px-2"
            style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.5)" }}
          >
            Professional pressure washing and vehicle detailing services across the Greater Toronto Area. Transform your
            property with our expert cleaning solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 pt-5 sm:pt-6 justify-center">
            <Button
              size="lg"
              onClick={onGetQuote}
              className="black-accent hover:bg-primary button-hover animate-pulse-glow focus-enhanced premium-shadow text-sm sm:text-base px-4 sm:px-6 py-2.5 sm:py-3 h-auto"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              className="button-hover focus-enhanced bg-black/50 backdrop-blur-md border-white/50 text-white hover:bg-black/70 hover:border-white/70 text-sm sm:text-base px-4 sm:px-6 py-2.5 sm:py-3 h-auto"
            >
              View Our Services
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-5 pt-8 sm:pt-10">
            <div className="flex items-center space-x-2 bg-black/70 backdrop-blur-md px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border border-white/20">
              <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-400 fill-current" />
              <span className="text-xs sm:text-sm font-semibold text-white">5.0 Rating</span>
            </div>
            <div className="flex items-center space-x-2 bg-black/70 backdrop-blur-md px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border border-white/20">
              <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-green-400" />
              <span className="text-xs sm:text-sm font-semibold text-white">500+ Happy Customers</span>
            </div>
            <div className="flex items-center space-x-2 bg-black/70 backdrop-blur-md px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border border-white/20">
              <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
              <span className="text-xs sm:text-sm font-semibold text-white">(647) 807-1900</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
