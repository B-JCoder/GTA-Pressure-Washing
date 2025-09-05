import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Mississauga",
      rating: 5,
      text: "Amazing service! My driveway looks brand new. The team was professional and efficient.",
    },
    {
      name: "Mike Chen",
      location: "Toronto",
      rating: 5,
      text: "Best pressure washing service in the GTA. They transformed my deck and patio completely.",
    },
    {
      name: "Lisa Rodriguez",
      location: "Brampton",
      rating: 5,
      text: "Excellent vehicle detailing! My car has never looked better. Highly recommend GTA Pressure Washing.",
    },
  ]

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>
      <div className="absolute inset-0 hero-glass"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="glass-card px-6 py-2 rounded-full w-fit mx-auto mb-4 premium-shadow">
            <span className="text-sm font-semibold uppercase tracking-wider text-foreground">Testimonials</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-shadow">What Our Customers Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
      <Card
  key={index}
  className="bg-black/50 backdrop-blur-md border-white/10 card-hover animate-fade-in-up focus-enhanced premium-shadow hover:shadow-2xl transition-all duration-300 min-h-[320px] p-2"
  style={{ animationDelay: `${index * 0.1}s` }}
>
  <CardContent className="pt-10 pb-8 px-8 h-full flex flex-col justify-between">
    <div className="flex mb-8 justify-center">
      {[...Array(testimonial.rating)].map((_, i) => (
        <Star key={i} className="h-6 w-6 fill-primary text-primary" />
      ))}
    </div>
    <p className="text-gray-200 mb-8 italic text-lg leading-relaxed text-center flex-grow">
      "{testimonial.text}"
    </p>
    <div className="text-center">
      <div className="font-semibold text-lg text-white">{testimonial.name}</div>
      <div className="text-sm text-gray-300">{testimonial.location}</div>
    </div>
  </CardContent>
</Card>

          ))}
        </div>
      </div>
    </section>
  )
}
