import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Layers,
  Gauge,
  Ruler,
  Factory,
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroSlides = [
    {
      src: '/u-bolt.jpg',
      alt: 'U-Bolts',
      tag: 'Fasteners',
      title: 'U-Bolts',
      subtitle: 'Precision-bent for pipe & solar rail clamping',
    },
    {
      src: '/j-bolt.jpg',
      alt: 'J-Bolts',
      tag: 'Anchoring',
      title: 'J-Bolts',
      subtitle: 'High-tensile hook bolts for secure anchoring',
    },
    {
      src: '/solar-parts.jpg',
      alt: 'Rectangular Clamp Plate',
      tag: 'Stamped Plates',
      title: 'Rectangular Clamp Plate',
      subtitle: 'Flat two-hole plates for even load distribution',
    },
    {
      src: '/solar-parts2.jpg',
      alt: 'Rounded Clamp Strap',
      tag: 'Stamped Plates',
      title: 'Rounded Clamp Strap',
      subtitle: 'Smooth-edged straps for solar mounting frames',
    },
    {
      src: '/powerpress.jpg',
      alt: 'Power Press Machine',
      tag: 'Machinery',
      title: 'Power Press Facility',
      subtitle: 'Heavy-duty forming, bending, and punching line',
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
    }, 4000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const products = [
    {
      category: 'Fasteners',
      name: 'U-Bolts',
      image: '/u-bolt.jpg',
      description:
        'Precision-bent U-bolts engineered for clamping pipes, tubes, and structural solar mounting rails securely.',
      specs: 'MS, GI & Stainless Steel',
    },
    {
      category: 'Anchoring',
      name: 'J-Bolts',
      image: '/j-bolt.jpg',
      description:
        'High-tensile hook bolts designed for anchoring solar structures into concrete foundations and roofing purlins.',
      specs: 'Custom Lengths & Angles',
    },
    {
      category: 'Stamped Plates',
      name: 'Rectangular Clamp Plate',
      image: '/solar-parts.jpg',
      description:
        'Precision-punched flat rectangular plates designed to pair with U-bolts for even load distribution on solar structures.',
      specs: 'Custom Thickness & Holes',
    },
    {
      category: 'Stamped Plates',
      name: 'Rounded Clamp Strap',
      image: '/solar-parts2.jpg',
      description:
        'Smooth-edged, two-hole clamping plates stamped for securing pipes, rails, and frames with reduced edge wear.',
      specs: 'Power-Pressed MS, GI & SS',
    },
  ];

  const highlights = [
    {
      icon: Gauge,
      label: 'Power Press Line',
      detail: 'Uniform forming & punching',
    },
    {
      icon: Ruler,
      label: 'Custom Sizing',
      detail: 'Built to sample or drawing',
    },
    {
      icon: Layers,
      label: 'Solar-Grade Finishes',
      detail: 'MS, GI & Stainless Steel',
    },
    {
      icon: Factory,
      label: 'Kathwada, Ahmedabad',
      detail: 'Gujarat — 382430',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#FAF9F6] text-zinc-800 font-sans antialiased overflow-x-hidden selection:bg-teal-100 selection:text-teal-900">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/80">
        <div className="w-full px-4 sm:px-6 lg:px-16">
          <div className="flex justify-between items-center h-[72px]">
            {/* Brand Logo */}
            <a href="#" className="flex items-center space-x-3 group">
              <div className="p-1 bg-white rounded-lg border border-stone-200 shadow-sm group-hover:border-teal-300 transition">
                <img
                  src="/logo.jpg"
                  alt="Nirmaan Manufacturing Logo"
                  className="h-9 w-9 object-contain rounded"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base tracking-[0.08em] text-zinc-900 leading-tight">
                  NIRMAAN
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.18em] text-teal-700 font-semibold uppercase leading-none mt-0.5">
                  MANUFACTURING
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-3 text-xs font-semibold tracking-wide uppercase">
              <a
                href="#about"
                className="bg-white border border-stone-200 hover:border-teal-700 hover:text-teal-800 text-zinc-700 px-4 py-2.5 rounded-lg transition shadow-sm"
              >
                About
              </a>
              <a
                href="#products"
                className="bg-white border border-stone-200 hover:border-teal-700 hover:text-teal-800 text-zinc-700 px-4 py-2.5 rounded-lg transition shadow-sm"
              >
                Products
              </a>
              <a
                href="#machinery"
                className="bg-white border border-stone-200 hover:border-teal-700 hover:text-teal-800 text-zinc-700 px-4 py-2.5 rounded-lg transition shadow-sm"
              >
                Manufacturing
              </a>
              <a
                href="#contact"
                className="bg-zinc-900 hover:bg-teal-800 text-white px-5 py-2.5 rounded-lg transition shadow-sm"
              >
                Contact Us
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-zinc-700 hover:bg-stone-200/60 transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-5 space-y-1 text-sm font-medium text-zinc-700 shadow-sm">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg hover:bg-stone-50 hover:text-teal-700"
            >
              About
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg hover:bg-stone-50 hover:text-teal-700"
            >
              Products
            </a>
            <a
              href="#machinery"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg hover:bg-stone-50 hover:text-teal-700"
            >
              Manufacturing
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg bg-zinc-900 text-white text-center mt-2"
            >
              Contact Us
            </a>
          </div>
        )}
      </header>

      {/* Hero Section with Subtle Drafting Grid */}
      <section
        className="w-full relative py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-16 border-b border-stone-200/80"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(20, 83, 45, 0.06) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Side: Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 bg-white border border-stone-200 shadow-sm text-zinc-700 text-xs font-medium px-3.5 py-1.5 rounded-full mb-6">
              <span className="h-2 w-2 rounded-full bg-teal-600" />
              <span>Solar Fasteners & Power-Pressed Hardware</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-zinc-900 mb-6 leading-[1.12]">
              Precision hardware engineered for{' '}
              <span className="text-teal-800">lasting strength.</span>
            </h1>

            <p className="text-zinc-600 text-base sm:text-lg max-w-xl mb-9 leading-relaxed">
              Nirmaan Manufacturing produces U-Bolts, J-Bolts, C-Bolts, and custom stamped clamp plates using heavy-duty power press machinery for solar mounting structures.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 bg-teal-800 hover:bg-teal-900 text-white font-medium px-7 py-3.5 rounded-xl transition shadow-sm"
              >
                Explore Products
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/919428036107?text=Hello%20Nirmaan%20Manufacturing%2C%20I%20would%20like%20to%20inquire%20about%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-zinc-800 border border-stone-300 font-medium px-7 py-3.5 rounded-xl transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="h-5 w-5 text-[#25D366]"
                >
                  <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.83.74 5.5 2.04 7.82L.5 31.5l7.9-2.07A15.44 15.44 0 0016 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.25c-2.54 0-4.9-.75-6.88-2.04l-.49-.31-5.11 1.34 1.36-4.98-.32-.51A12.69 12.69 0 013.25 16c0-7.03 5.72-12.75 12.75-12.75S28.75 8.97 28.75 16 23.03 28.75 16 28.75zm7-9.55c-.38-.19-2.26-1.12-2.61-1.24-.35-.13-.6-.19-.86.19-.25.38-.98 1.24-1.21 1.5-.22.25-.44.28-.82.09-.38-.19-1.61-.59-3.07-1.89-1.13-1.01-1.9-2.26-2.12-2.64-.22-.38-.02-.59.17-.78.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.86-2.07-1.17-2.83-.31-.74-.62-.64-.86-.65h-.73c-.25 0-.66.09-1.01.47-.35.38-1.33 1.3-1.33 3.17s1.36 3.68 1.55 3.93c.19.25 2.68 4.09 6.49 5.74.91.39 1.62.62 2.17.8.91.29 1.74.25 2.4.15.73-.11 2.26-.92 2.58-1.81.32-.89.32-1.65.22-1.81-.1-.16-.35-.25-.73-.44z" />
                </svg>
                Inquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side: Premium Slideshow Frame */}
          <div className="lg:col-span-6">
            <div className="bg-white p-2.5 sm:p-3 rounded-3xl border border-stone-200/90 shadow-lg shadow-stone-200/50">
              <div className="relative overflow-hidden rounded-2xl bg-zinc-900">
                <img
                  src={heroSlides[currentSlide].src}
                  alt={heroSlides[currentSlide].alt}
                  className="w-full h-64 sm:h-80 lg:h-[400px] object-cover transition-all duration-500"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-zinc-900 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  {heroSlides[currentSlide].tag}
                </div>

                {/* Bottom Gradient Caption */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-zinc-950/85 via-zinc-900/40 to-transparent p-5 sm:p-6 text-white">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-tight">
                        {heroSlides[currentSlide].title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-200 mt-1">
                        {heroSlides[currentSlide].subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-stone-300 shrink-0">
                      0{currentSlide + 1} / 0{heroSlides.length}
                    </span>
                  </div>
                </div>

                {/* Arrows */}
                <button
                  onClick={prevSlide}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-zinc-900 p-2 rounded-full shadow-md transition"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-zinc-900 p-2 rounded-full shadow-md transition"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Minimal Progress Bar Dots */}
              <div className="flex items-center justify-center gap-2 pt-3 pb-1">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === index
                      ? 'w-8 bg-teal-700'
                      : 'w-2 bg-stone-300 hover:bg-stone-400'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Trust / Highlights Strip */}
      <section className="w-full bg-white border-b border-stone-200/80">
        <div className="w-full px-4 sm:px-6 lg:px-16 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center space-x-3.5">
                <div className="p-2.5 rounded-xl bg-stone-100 text-teal-800 border border-stone-200/80 shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 leading-tight">{item.label}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-16 bg-[#FAF9F6]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-teal-800 font-semibold text-xs uppercase tracking-[0.16em]">
              About Nirmaan
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 mt-2 leading-tight">
              Built on consistency, accuracy, and honest workmanship.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-zinc-600 leading-relaxed text-base sm:text-lg border-l-0 lg:border-l lg:border-stone-200 lg:pl-10">
            <p>
              Nirmaan Manufacturing supplies dependable hardware and fastening components for solar energy installations and industrial structures. Every mounting system depends on small parts carrying heavy outdoor loads for years.
            </p>
            <p>
              By pairing quality raw materials with dedicated power press operations, we maintain uniform dimensions, clean punching, and reliable finish across every batch that leaves our Ahmedabad workshop.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-16 bg-white border-y border-stone-200/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-teal-800 font-semibold text-xs uppercase tracking-[0.16em]">
              Product Range
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 mt-2">
              Our Core Components
            </h2>
          </div>
          <p className="text-zinc-600 max-w-md text-sm sm:text-base">
            Standard and custom-dimensioned hardware manufactured for solar structure assembly and industrial clamping.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item, index) => (
            <div
              key={index}
              className="group bg-[#FAF9F6] rounded-2xl border border-stone-200/90 overflow-hidden hover:border-teal-300 hover:shadow-lg hover:shadow-stone-200/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 border-b border-stone-200/70">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 text-zinc-800 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border border-stone-200 shadow-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-zinc-900 mb-2">{item.name}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between border-t border-stone-200/60 mt-auto">
                <span className="text-[11px] font-medium text-zinc-500">{item.specs}</span>
                <a
                  href={`https://wa.me/919428036107?text=${encodeURIComponent(
                    `Hello Nirmaan Manufacturing, I would like to inquire about ${item.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-semibold text-teal-800 hover:text-teal-900 shrink-0 ml-2"
                >
                  Inquire
                  <ArrowUpRight className="h-3.5 w-3.5 ml-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing / Power Press Section */}
      <section id="machinery" className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-16 bg-[#FAF9F6]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-teal-800 font-semibold text-xs uppercase tracking-[0.16em]">
              Production Capability
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 mt-2 mb-5">
              Powered by Heavy-Duty Power Press Machinery
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-8 text-base">
              Our workshop relies on precision power press machines for accurate metal forming, bending, punching, and stamping. This ensures dependable repeatability across bulk runs as well as custom-sized solar fitting parts.
            </p>
            <ul className="space-y-4 text-zinc-700 text-sm sm:text-base">
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <span>Consistent bending geometry for U, J, and C-profile bolts</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <span>Clean punching and stamping for solar mounting brackets & clamp plates</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <span>Visual and dimensional inspection before every dispatch</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-zinc-900 text-stone-100 rounded-3xl p-8 sm:p-10 shadow-xl shadow-stone-300/40">
            <div className="flex items-center space-x-3 mb-7">
              <div className="p-2.5 bg-teal-500/15 text-teal-300 rounded-xl border border-teal-400/20">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-white">Why Choose Nirmaan</h3>
            </div>
            <div className="space-y-6 text-sm text-stone-300">
              <div className="border-b border-zinc-800 pb-5">
                <strong className="text-white block text-base mb-1">Dimensional Accuracy</strong>
                Parts fit smoothly on-site, reducing delays during solar panel installation.
              </div>
              <div className="border-b border-zinc-800 pb-5">
                <strong className="text-white block text-base mb-1">Custom Requirements</strong>
                Components produced according to your sample dimensions or technical drawings.
              </div>
              <div>
                <strong className="text-white block text-base mb-1">Reliable Turnaround</strong>
                Streamlined power press workflow designed for timely production schedules.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="w-full bg-white border-t border-stone-200 pt-16 pb-20 sm:pb-12 px-4 sm:px-6 lg:px-16">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo.jpg"
                alt="Nirmaan Manufacturing Logo"
                className="h-11 w-11 object-contain rounded border border-stone-200 p-0.5"
              />
              <div className="flex flex-col">
                <span className="font-bold text-base tracking-[0.08em] text-zinc-900 leading-none">
                  NIRMAAN
                </span>
                <span className="text-[10px] tracking-[0.18em] text-teal-700 font-semibold uppercase mt-1">
                  MANUFACTURING
                </span>
              </div>
            </div>
            <p className="text-zinc-600 text-sm max-w-sm leading-relaxed">
              Manufacturer of U-Bolts, J-Bolts, C-Bolts, and precision power-pressed components for solar fitting and industrial structures.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-3.5 text-sm text-zinc-700 md:justify-self-end">
            <h3 className="font-semibold text-zinc-900 text-sm uppercase tracking-wider mb-4">
              Contact Information
            </h3>
            <a
              href="https://maps.app.goo.gl/U2gkWMKQqeBCr13G7?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start space-x-3 hover:text-teal-800 transition group"
            >
              <MapPin className="h-4 w-4 text-teal-700 shrink-0 mt-1" />
              <span className="leading-relaxed underline decoration-stone-300 group-hover:decoration-teal-700">
                62, R K Industrial Estate, Singarwa - Bhuvaladi Rd, Near Shreenath Estate,
                <br />
                Kathwada, Ahmedabad, Gujarat - 382430
              </span>
            </a>
            <a
              href="tel:+919428036107"
              className="flex items-center space-x-3 hover:text-teal-800 transition group"
            >
              <Phone className="h-4 w-4 text-teal-700 shrink-0" />
              <span className="underline decoration-stone-300 group-hover:decoration-teal-700">
                +91 9428036107
              </span>
            </a>
            <a
              href="mailto:nirmaan.mgf@gmail.com"
              className="flex items-center space-x-3 hover:text-teal-800 transition group"
            >
              <Mail className="h-4 w-4 text-teal-700 shrink-0" />
              <span className="underline decoration-stone-300 group-hover:decoration-teal-700 break-all">
                nirmaan.mgf@gmail.com
              </span>
            </a>
          </div>
        </div>

        <div className="border-t border-stone-200/80 mt-12 pt-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Nirmaan Manufacturing. All rights reserved.
        </div>

      </footer>


      {/* Floating WhatsApp Button */}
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
