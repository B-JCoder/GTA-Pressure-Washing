import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function PricingSection() {
  const pricingPlans = [
    {
      title: "Driveway Cleaning",
      price: "Starting at $150",
      features: ["Up to 500 sq ft", "Eco-friendly cleaning", "Same-day service available"],
    },
    {
      title: "Complete Package",
      price: "Starting at $300",
      features: ["Driveway + Walkway", "Deck or Patio", "Fence cleaning"],
      popular: true,
    },
    {
      title: "Vehicle Detailing",
      price: "Starting at $120",
      features: ["Exterior wash & wax", "Interior deep clean", "Tire & rim care"],
    },
  ]

  return (
    <section id="pricing" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50/50"></div>
      <div className="absolute inset-0 hero-glass"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="glass-card px-6 py-2 rounded-full w-fit mx-auto mb-4 premium-shadow">
            <span className="text-sm font-semibold uppercase tracking-wider text-foreground">Pricing</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-shadow">Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground">Competitive rates with no hidden fees</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
           <Card
  key={index}
  className={`bg-black/40 backdrop-blur-md border-white/10 animate-fade-in-up focus-enhanced premium-shadow p-6 min-h-[400px] ${
    plan.popular ? "border-primary shadow-2xl scale-105 bg-black/60" : ""
  }`}
  style={{ animationDelay: `${index * 0.1}s` }}
>
  <CardHeader className="text-center pb-6">
    {plan.popular && (
      <div className="bg-black/70 backdrop-blur-md text-primary text-sm font-semibold py-3 px-6 rounded-full mb-6 w-fit mx-auto premium-shadow border border-primary/20">
        Most Popular
      </div>
    )}
    <CardTitle className="text-2xl text-white mb-4">{plan.title}</CardTitle>
    <div className="text-4xl font-bold text-gradient mb-4">{plan.price}</div>
  </CardHeader>
  <CardContent>
    <ul className="space-y-4">
      {plan.features.map((feature, featureIndex) => (
        <li key={featureIndex} className="flex items-center space-x-3">
          <CheckCircle className="h-5 w-5 text-primary" />
          <span className="text-gray-100 text-base">{feature}</span>
        </li>
      ))}
    </ul>
  </CardContent>
</Card>

          ))}
        </div>
      </div>
    </section>
  )
}
