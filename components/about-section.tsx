import { Phone } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 black-gradient"></div>
      <div className="absolute inset-0 bg-[url('/professional-cleaning-team-with-pressure-washing-e.jpg')] bg-cover bg-center opacity-10"></div>
      <div className="absolute inset-0 hero-glass"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="bg-black/30 backdrop-blur-md border border-white/10 rounded-3xl p-6 premium-shadow transform hover:scale-105 transition-all duration-500">
              <img
                src="/professional-cleaning-team-with-pressure-washing-e.jpg"
                alt="GTA Pressure Washing Team"
                className="rounded-2xl shadow-2xl w-full h-[280px] object-cover"
              />
            </div>
          </div>
          <div className="space-y-6 animate-fade-in-up text-white" style={{ animationDelay: "0.2s" }}>
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-shadow leading-snug">About GTA Pressure Washing</h2>
              <p className="text-lg text-white/90 leading-relaxed">
                Serving the Greater Toronto Area with pride, we're committed to delivering exceptional cleaning services
                that transform your property. Our experienced team uses professional-grade equipment and eco-friendly
                solutions to ensure outstanding results.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center bg-black/30 backdrop-blur-md border border-white/10 p-4 rounded-2xl premium-shadow min-h-[100px] flex flex-col justify-center">
                <div className="text-2xl font-bold text-primary mb-1">500+</div>
                <div className="text-white/80 text-sm">Happy Customers</div>
              </div>
              <div className="text-center bg-black/30 backdrop-blur-md border border-white/10 p-4 rounded-2xl premium-shadow min-h-[100px] flex flex-col justify-center">
                <div className="text-2xl font-bold text-primary mb-1">5+</div>
                <div className="text-white/80 text-sm">Years Experience</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-black/30 backdrop-blur-md border border-white/10 p-5 rounded-2xl premium-shadow min-h-[70px]">
              <div className="p-2.5 bg-primary rounded-full">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-white">(647) 807-1900</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
