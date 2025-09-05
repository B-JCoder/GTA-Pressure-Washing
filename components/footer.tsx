export function Footer() {
  return (
    <footer className="black-gradient py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GTAlogo-re-MFQODeU4ThJqibuYkOdd1Wl0qRU8M8.png"
              alt="GTA Pressure Washing Logo"
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-300">
              Keeping our community sparkling with professional pressure washing and vehicle detailing services.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>(647) 807-1900</p>
              <p>janaarth@gtapressurewashingg.com</p>
              <p>Greater Toronto Area</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 GTA Pressure Washing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
