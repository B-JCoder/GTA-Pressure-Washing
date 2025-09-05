"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets, Car, CheckCircle, ArrowRight } from "lucide-react"

interface ServicesSectionProps {
  onServiceSelect: (service: string) => void
}

export function ServicesSection({ onServiceSelect }: ServicesSectionProps) {
  const services = [
    {
      title: "Pressure Washing",
      description: "Professional cleaning for driveways, fences, decks, and patios",
      icon: <Droplets className="h-8 w-8" />,
      items: ["Driveways", "Fences", "Decks", "Patios", "Sidewalks", "Exterior Walls"],
      value: "pressure-washing",
    },
    {
      title: "Vehicle Detailing",
      description: "Complete interior and exterior vehicle cleaning services",
      icon: <Car className="h-8 w-8" />,
      items: ["Exterior Wash & Wax", "Interior Deep Clean", "Engine Bay Cleaning", "Tire & Rim Care"],
      value: "vehicle-detailing",
    },
  ]

  return (
    <section id="services" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/30 to-white"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/5 to-transparent"></div>
      <div className="absolute inset-0 hero-glass"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="glass-card px-6 py-3 rounded-full w-fit mx-auto mb-6 premium-shadow">
            <span className="text-sm font-semibold uppercase tracking-wider text-foreground">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-shadow">Professional Cleaning Solutions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Transform your property with our expert cleaning services designed for lasting results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
  key={index}
  className="bg-black/40 backdrop-blur-md border-white/10 animate-fade-in-up focus-enhanced premium-shadow hover:scale-105 transition-all duration-300 shadow-2xl p-6 min-h-[500px]"
  style={{ animationDelay: `${index * 0.1}s` }}
>
  <CardHeader className="text-center pb-6">
    <div
      className="mx-auto mb-6 p-8 bg-black/50 backdrop-blur-md rounded-2xl w-fit premium-shadow border border-white/10"
      style={{ animationDelay: `${index * 0.5}s` }}
    >
      <div className="text-primary scale-125">{service.icon}</div>
    </div>
    <CardTitle className="text-2xl lg:text-3xl text-white mb-4">{service.title}</CardTitle>
    <CardDescription className="text-lg leading-relaxed text-gray-200">
      {service.description}
    </CardDescription>
  </CardHeader>
  <CardContent className="space-y-6">
    <ul className="space-y-4">
      {service.items.map((item, itemIndex) => (
        <li
          key={itemIndex}
          className="flex items-center space-x-3 animate-slide-in-left"
          style={{ animationDelay: `${index * 0.1 + itemIndex * 0.05}s` }}
        >
          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
          <span className="text-base text-gray-100">{item}</span>
        </li>
      ))}
    </ul>
    <Button
      className="w-full black-accent hover:bg-primary button-hover focus-enhanced text-lg py-4 h-auto premium-shadow"
      onClick={() => onServiceSelect(service.value)}
    >
      Book {service.title}
      <ArrowRight className="ml-2 h-5 w-5" />
    </Button>
  </CardContent>
</Card>

          ))}
        </div>
      </div>
    </section>
  )
}
