import React, { useState, useEffect } from 'react';
import {
  Wrench,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroSlides = [
    {
      src: '/u-bolt.jpg',
      alt: 'U-Bolts',
      title: 'U-Bolts',
      subtitle: 'Precision-bent for pipe & solar rail clamping',
    },
    {
      src: '/j-bolt.jpg',
      alt: 'J-Bolts',
      title: 'J-Bolts',
      subtitle: 'High-tensile hook bolts for secure anchoring',
    },
    {
      src: '/solar-parts.jpg',
      alt: 'Solar Fitting Components',
      title: 'Solar Fitting Hardware',
      subtitle: 'Custom power-pressed brackets & plates',
    },
    {
      src: '/solar-parts2.jpg',
      alt: 'Solar Fitting Components',
      title: 'Solar Fitting Hardware',
      subtitle: 'Custom power-pressed brackets & plates',
    },
    {
      src: '/powerpress.jpg',
      alt: 'C-Bolts',
      title: 'Power Press',
      subtitle: 'Heavy-duty Power press machine',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const products = [
    {
      name: 'U-Bolts',
      image: '/u-bolt.jpg',
      description:
        'Precision-bent U-bolts engineered for clamping pipes, tubes, and structural solar mounting rails securely.',
      specs: 'Available in MS, GI, and Stainless Steel finishes',
    },
    {
      name: 'J-Bolts',
      image: '/j-bolt.jpg',
      description:
        'High-tensile hook bolts designed for anchoring solar structures into concrete foundations and roofing purlins.',
      specs: 'Custom thread lengths and bend angles available',
    },
    {
      name: 'Rectangular Clamp Plate',
      image: '/solar-parts.jpg',
      description:
        'Precision-punched flat rectangular plates designed to pair with U-bolts and fasteners for even load distribution on solar mounting structures.',
      specs: 'Available in custom thicknesses and hole spacing',
    },
    {
      name: 'Rounded Clamp Strap',
      image: '/solar-parts2.jpg',
      description:
        'Smooth-edged, two-hole clamping plates stamped for securing pipes, rails, and structural frames with reduced edge wear.',
      specs: 'Clean power-pressed finish in MS, GI, and SS',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-stone-50 text-zinc-800 font-sans overflow-x-hidden">
      {/* Full-Width Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="w-full px-4 sm:px-6 lg:px-16">
          <div className="flex justify-between items-center h-16">
            {/* Brand Logo / Name */}
            <a href="#" className="flex items-center space-x-2.5 sm:space-x-3 py-1">
              <img
                src="/logo.jpg"
                alt="Nirmaan Manufacturing Logo"
                className="h-9 w-9 sm:h-10 sm:w-10 object-contain rounded-md"
              />
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base tracking-wide text-zinc-900 leading-tight">
                  NIRMAAN
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-wider text-teal-700 font-semibold uppercase leading-none">
                  MANUFACTURING
                </span>
              </div>
            </a>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8 lg:space-x-10 text-sm font-medium text-zinc-600">
              <a href="#about" className="hover:text-teal-700 transition">About Us</a>
              <a href="#products" className="hover:text-teal-700 transition">Our Products</a>
              <a href="#machinery" className="hover:text-teal-700 transition">Manufacturing</a>
              <a href="#contact" className="hover:text-teal-700 transition">Contact</a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-zinc-600 hover:text-zinc-900 hover:bg-stone-100 transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-4 space-y-1 text-sm font-medium text-zinc-700 shadow-sm">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-2 rounded-md hover:bg-stone-50 hover:text-teal-700"
            >
              About Us
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-2 rounded-md hover:bg-stone-50 hover:text-teal-700"
            >
              Our Products
            </a>
            <a
              href="#machinery"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-2 rounded-md hover:bg-stone-50 hover:text-teal-700"
            >
              Manufacturing
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-2 rounded-md hover:bg-stone-50 hover:text-teal-700"
            >
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Full-Width Hero Section */}
      <section className="w-full bg-gradient-to-b from-teal-50/60 via-stone-50 to-stone-50 py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-16 border-b border-stone-200/70">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Text Content */}
          <div className="lg:col-span-6 text-left">
            <span className="inline-block bg-teal-100/70 text-teal-800 border border-teal-200 text-xs font-medium px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full tracking-wide mb-4 sm:mb-5">
              Precision Fasteners & Solar Fitting Components
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 mb-4 sm:mb-6 leading-tight">
              Reliable Industrial Hardware Built for{' '}
              <span className="text-teal-700">Strength & Durability</span>
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg lg:text-xl max-w-2xl mb-7 sm:mb-9 leading-relaxed">
              At Nirmaan Manufacturing, we specialize in producing high-precision U-Bolts, J-Bolts, C-Bolts, and custom sheet-metal fittings engineered for solar mounting structures.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 sm:px-7 py-3 rounded-lg transition text-center shadow-sm"
              >
                Explore Our Products
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto bg-white hover:bg-stone-100 text-zinc-800 border border-stone-300 font-medium px-6 sm:px-7 py-3 rounded-lg transition text-center"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right Side: Single-Photo Slideshow */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
              <img
                src={heroSlides[currentSlide].src}
                alt={heroSlides[currentSlide].alt}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover transition-all duration-500"
              />

              {/* Subtle Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/40 to-transparent p-4 sm:p-5 text-white">
                <h3 className="text-base sm:text-lg font-semibold leading-tight pr-16">
                  {heroSlides[currentSlide].title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200 mt-0.5 pr-16">
                  {heroSlides[currentSlide].subtitle}
                </p>
              </div>

              {/* Left / Right Arrow Buttons */}
              <button
                onClick={prevSlide}
                aria-label="Previous photo"
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 bg-white/85 hover:bg-white text-zinc-800 p-1.5 sm:p-2 rounded-full shadow transition"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next photo"
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 bg-white/85 hover:bg-white text-zinc-800 p-1.5 sm:p-2 rounded-full shadow transition"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-4 right-4 sm:right-5 flex space-x-1.5 sm:space-x-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all ${currentSlide === index
                      ? 'w-5 sm:w-6 bg-teal-400'
                      : 'w-2 bg-white/60 hover:bg-white'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width About Section */}
      <section id="about" className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16 bg-white border-b border-stone-200/70">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-4">
            <span className="text-teal-700 font-medium text-xs sm:text-sm uppercase tracking-wider">Who We Are</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-1">About Nirmaan Manufacturing</h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-zinc-600 leading-relaxed text-sm sm:text-base">
            <p>
              Nirmaan Manufacturing is dedicated to supplying dependable hardware and fastening solutions for the growing renewable energy and industrial sectors. Every solar installation relies on precision components carrying structural loads for decades.
            </p>
            <p>
              By combining quality raw materials with dedicated power press operations, we ensure consistent dimensions, clean threading, and reliable performance across every batch we produce.
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width Products Section */}
      <section id="products" className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16 bg-stone-50">
        <div className="mb-8 sm:mb-12">
          <span className="text-teal-700 font-medium text-xs sm:text-sm uppercase tracking-wider">Product Range</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-1">Our Core Products</h2>
          <p className="text-zinc-600 mt-2 max-w-2xl text-sm sm:text-base">
            Standard and custom-dimensioned hardware tailored for solar structure assembly and industrial applications.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white p-5 sm:p-6 rounded-xl border border-stone-200/90 shadow-sm hover:border-teal-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="w-full h-40 mb-4 overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">{item.name}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-5">{item.description}</p>
              </div>
              <div className="text-xs font-medium text-teal-800 bg-teal-50/70 border border-teal-100 px-3 py-2 rounded-md">
                {item.specs}
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Full-Width Manufacturing / Power Press Section */}
      <section id="machinery" className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16 bg-teal-900/5 border-y border-stone-200">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <span className="text-teal-700 font-medium text-xs sm:text-sm uppercase tracking-wider">
              Our Production Capability
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-2 mb-4">
              Powered by Precision Power Press Machinery
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6 text-sm sm:text-base">
              Our workshop utilizes heavy-duty power press machines for accurate metal forming, bending, punching, and stamping. This allows us to maintain uniform quality across high-volume runs as well as custom-sized solar fitting parts.
            </p>
            <ul className="space-y-3 text-zinc-700 text-sm">
              <li className="flex items-start sm:items-center space-x-3">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5 sm:mt-0" />
                <span>Consistent bending accuracy for U, J, and C-profile bolts</span>
              </li>
              <li className="flex items-start sm:items-center space-x-3">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5 sm:mt-0" />
                <span>Clean punching and stamping for solar mounting brackets & plates</span>
              </li>
              <li className="flex items-start sm:items-center space-x-3">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5 sm:mt-0" />
                <span>Strict quality inspection before dispatch</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center space-x-3 mb-5">
              <div className="p-2.5 bg-teal-50 text-teal-700 rounded-lg border border-teal-100">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-zinc-900">Why Choose Nirmaan?</h3>
            </div>
            <div className="space-y-4 text-sm text-zinc-600">
              <p>
                <strong className="text-zinc-900 block mb-0.5">Dimensional Accuracy</strong>
                Parts fit smoothly on-site without delays during solar panel installation.
              </p>
              <p>
                <strong className="text-zinc-900 block mb-0.5">Custom Requirements</strong>
                Ability to manufacture components based on your specific drawings or sample dimensions.
              </p>
              <p>
                <strong className="text-zinc-900 block mb-0.5">Timely Production</strong>
                Streamlined power press workflow ensures dependable turnaround times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Contact / Footer Section */}
      <footer id="contact" className="w-full bg-white py-12 sm:py-14 px-4 sm:px-6 lg:px-16 pb-20 sm:pb-14">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo.jpg"
                alt="Nirmaan Manufacturing Logo"
                className="h-11 w-11 sm:h-12 sm:w-12 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-lg tracking-wide text-zinc-900 leading-none">
                  NIRMAAN
                </span>
                <span className="text-[11px] sm:text-xs tracking-wider text-teal-700 font-semibold uppercase mt-0.5">
                  MANUFACTURING
                </span>
              </div>
            </div>
            <p className="text-zinc-600 text-sm max-w-md leading-relaxed">
              Manufacturer of U-Bolts, J-Bolts, C-Bolts, and precision power-pressed components for solar fitting and industrial structures.
            </p>
          </div>

          <div className="space-y-3 text-sm text-zinc-700">
            <h3 className="font-semibold text-zinc-900 text-base mb-2">Contact Information</h3>
            <a
              href="https://maps.app.goo.gl/U2gkWMKQqeBCr13G7?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start space-x-3 hover:text-teal-700 transition group"
            >
              <MapPin className="h-4 w-4 text-teal-700 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="underline decoration-stone-300 group-hover:decoration-teal-700 leading-relaxed">
                62, R K Industrial Estate, Singarwa - Bhuvaladi Rd, Near Shreenath Estate, <br />
                Kathwada, Ahmedabad, Gujarat - 382430
              </span>
            </a>
            <a
              href="tel:+919428036107"
              className="flex items-center space-x-3 hover:text-teal-700 transition group"
            >
              <Phone className="h-4 w-4 text-teal-700 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="underline decoration-stone-300 group-hover:decoration-teal-700">
                +91 9428036107
              </span>
            </a>
            <a
              href="mailto:nirmaan.mgf@gmail.com"
              className="flex items-center space-x-3 hover:text-teal-700 transition group"
            >
              <Mail className="h-4 w-4 text-teal-700 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="underline decoration-stone-300 group-hover:decoration-teal-700 break-all">
                nirmaan.mgf@gmail.com
              </span>
            </a>
          </div>
        </div>

        <div className="border-t border-stone-100 mt-10 pt-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Nirmaan Manufacturing. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button (Bottom-Right Corner) */}
      <a
        href="https://wa.me/919428036107?text=Hello%20Nirmaan%20Manufacturing%2C%20I%20would%20like%20to%20inquire%20about%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7 sm:w-8 sm:h-8"
        >
          <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.83.74 5.5 2.04 7.82L.5 31.5l7.9-2.07A15.44 15.44 0 0016 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.25c-2.54 0-4.9-.75-6.88-2.04l-.49-.31-5.11 1.34 1.36-4.98-.32-.51A12.69 12.69 0 013.25 16c0-7.03 5.72-12.75 12.75-12.75S28.75 8.97 28.75 16 23.03 28.75 16 28.75zm7-9.55c-.38-.19-2.26-1.12-2.61-1.24-.35-.13-.6-.19-.86.19-.25.38-.98 1.24-1.21 1.5-.22.25-.44.28-.82.09-.38-.19-1.61-.59-3.07-1.89-1.13-1.01-1.9-2.26-2.12-2.64-.22-.38-.02-.59.17-.78.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.86-2.07-1.17-2.83-.31-.74-.62-.64-.86-.65h-.73c-.25 0-.66.09-1.01.47-.35.38-1.33 1.3-1.33 3.17s1.36 3.68 1.55 3.93c.19.25 2.68 4.09 6.49 5.74.91.39 1.62.62 2.17.8.91.29 1.74.25 2.4.15.73-.11 2.26-.92 2.58-1.81.32-.89.32-1.65.22-1.81-.1-.16-.35-.25-.73-.44z" />
        </svg>
      </a>
    </div>
  );
}