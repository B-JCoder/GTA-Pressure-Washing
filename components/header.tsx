"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"   // ✅ sahi import

interface HeaderProps {
  onGetQuote: () => void
}

export function Header({ onGetQuote }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
   <header
  className={`sticky top-0 z-50 transition-all duration-300 ${
    isScrolled
      ? "glass-header shadow-lg"
      : "bg-background/80 backdrop-blur-sm border-b border-border/50"
  } h-[70px] flex items-center overflow-hidden`} // ✅ fixed height
>
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Logo */}
          <Image
            src="/GTAlogo-re.png"
            alt="GTA Pressure Washing Logo"
            className="h-30 w-auto" // ✅ bara logo
            width={160}
            height={40}
            priority
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="#home"
            className="text-sm text-foreground hover:text-primary transition-colors focus-enhanced"
          >
            Home
          </Link>
          <Link
            href="#services"
            className="text-sm text-foreground hover:text-primary transition-colors focus-enhanced"
          >
            Services
          </Link>
          <Link
            href="#about"
            className="text-sm text-foreground hover:text-primary transition-colors focus-enhanced"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-sm text-foreground hover:text-primary transition-colors focus-enhanced"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Button
            onClick={onGetQuote}
            className="hidden sm:flex black-accent hover:bg-primary button-hover focus-enhanced"
          >
            Get Free Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden focus-enhanced"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mobile-menu border-t border-border animate-fade-in-up">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <a
              href="#home"
              className="block text-foreground hover:text-primary transition-colors focus-enhanced"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#services"
              className="block text-foreground hover:text-primary transition-colors focus-enhanced"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#about"
              className="block text-foreground hover:text-primary transition-colors focus-enhanced"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block text-foreground hover:text-primary transition-colors focus-enhanced"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
            <Button
              onClick={() => {
                onGetQuote()
                setIsMobileMenuOpen(false)
              }}
              className="w-full black-accent text-primary-foreground hover:bg-primary button-hover"
            >
              Get Free Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
