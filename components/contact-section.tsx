"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"

interface ContactSectionProps {
  selectedService: string
  onServiceChange: (service: string) => void
}

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    alert("Thank you! We'll get back to you within 24 hours.")
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white"></div>
      <div className="absolute inset-0 hero-glass"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="glass-card px-6 py-2 rounded-full w-fit mx-auto mb-4 premium-shadow">
            <span className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact Us</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-shadow">Get Your Free Quote</h2>
          <p className="text-xl text-muted-foreground">Ready to transform your property? Contact us today!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-2xl font-semibold">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 service-glass p-4 rounded-lg premium-shadow">
                <Phone className="h-5 w-5 text-primary" />
                <span className="font-semibold">(647) 807-1900</span>
              </div>
              <div className="flex items-center space-x-3 service-glass p-4 rounded-lg premium-shadow">
                <Mail className="h-5 w-5 text-primary" />
                <span>janaarth@gtapressurewashingg.com</span>
              </div>
              <div className="flex items-center space-x-3 service-glass p-4 rounded-lg premium-shadow">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Serving Greater Toronto Area</span>
              </div>
            </div>

            <div className="pt-6">
              <div className="service-glass rounded-2xl p-6 premium-shadow">
                <img
                  src="/before-and-after-pressure-washing-transformation.jpg"
                  alt="Before and after pressure washing"
                  className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
              </div>
            </div>
          </div>

          <Card className="service-glass animate-fade-in-up premium-shadow" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>Request a Quote</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" className="focus-enhanced" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" className="focus-enhanced" required />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="focus-enhanced" required />
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" placeholder="(647) 123-4567" className="focus-enhanced" required />
                </div>

                <div>
                  <Label htmlFor="service">Service Needed</Label>
                  <Select value={selectedService} onValueChange={onServiceChange}>
                    <SelectTrigger className="focus-enhanced">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pressure-washing">Pressure Washing</SelectItem>
                      <SelectItem value="vehicle-detailing">Vehicle Detailing</SelectItem>
                      <SelectItem value="both">Both Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="focus-enhanced"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full black-accent hover:bg-primary button-hover focus-enhanced"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
