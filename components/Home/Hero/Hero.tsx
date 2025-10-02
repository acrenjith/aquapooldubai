
"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

const slides = [
  '/images/pool2.jpg',
  '/images/pool3.jpg',
  '/images/pool4.jpg',
  '/images/pool5.jpg',
]

const Hero = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  return (

  
    <div className="w-full pt-[4vh] md:pt-[12vh] h-[80vh] sm:h-[85vh] bg-[#0f0715] overflow-hidden relative">
      {slides.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Pool showcase"
          fill
          priority={i === 0}
          loading={i === 0 ? "eager" : "lazy"}
          className={`object-cover transition-opacity duration-700 ease-in-out ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              index === i ? 'bg-white w-6' : 'bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export const ProcessSection = () => (
  <section className="max-w-6xl mx-auto px-6 py-16 space-y-10">
    {/* Card 1: Build Process */}
    <div className="rounded-2xl bg-blue-50/80 border border-blue-100 shadow-sm p-6 md:p-8">
      <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center">
        <Image
          src="/images/process.jpg"
          alt="Pool Build Process"
          width={600}
          height={400}
          className="w-full md:w-1/2 rounded-xl shadow-lg object-cover"
          priority={false}
          loading="lazy"
        />
        <div className="flex-1">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-[#11284B]">Our Pool Build Process</h3>
          <p className="mb-6 text-lg text-gray-800 leading-relaxed">
            At Aqua Pools Dubai, we believe a swimming pool is more than just water and tiles — it’s a lifestyle investment. Our proven process ensures quality, durability, and elegance every step of the way:
          </p>
          <ul className="list-disc pl-5 space-y-3 text-base text-gray-900">
            <li>
              <strong>Consultation & Design:</strong> We begin by understanding your vision, space, and budget. Our design experts create 2D/3D concepts to bring your dream pool to life.
            </li>
            <li>
              <strong>Planning & Approvals:</strong> We handle all local Dubai municipality requirements, safety regulations, and permissions so your project moves forward smoothly.
            </li>
            <li>
              <strong>Excavation & Construction:</strong> Our skilled team prepares the site, installs strong foundations, plumbing, and electrical systems to ensure long-lasting performance.
            </li>
            <li>
              <strong>Finishing & Detailing:</strong> From premium tiles and lighting to water features and decking, we add finishing touches that make your pool stand out.
            </li>
            <li>
              <strong>Testing & Handover:</strong> Before handing over, we test water circulation, filtration, and safety measures to guarantee a flawless swimming experience.
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* Card 2: Cleaning & Maintenance */}
    <div className="rounded-2xl bg-amber-50/80 border border-amber-100 shadow-sm p-6 md:p-8">
      <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center">
        <Image
          src="/images/process2.jpg"
          alt="Pool Cleaning & Maintenance"
          width={600}
          height={400}
          className="w-full md:w-1/2 rounded-xl shadow-lg object-cover"
          priority={false}
          loading="lazy"
        />
        <div className="flex-1">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-[#11284B]">🧹 Our Pool Cleaning & Maintenance Service</h3>
          <p className="mb-6 text-lg text-gray-800 leading-relaxed">
            Your pool deserves regular care to stay crystal clear and hygienic. We offer professional cleaning services across Dubai to keep your pool safe, sparkling, and ready to enjoy:
          </p>
          <ul className="list-disc pl-5 space-y-3 text-base text-gray-900">
            <li>
              <strong>Skimming & Vacuuming:</strong> Remove leaves, dirt, and debris from the surface and floor.
            </li>
            <li>
              <strong>Tile & Wall Brushing:</strong> Prevent algae and stains with deep cleaning.
            </li>
            <li>
              <strong>Water Balancing:</strong> Test and adjust pH, chlorine, and alkalinity for safe swimming.
            </li>
            <li>
              <strong>Filter & Pump Check:</strong> Inspect and clean filters to keep water circulation smooth.
            </li>
            <li className="bg-white/70 border-l-4 border-amber-400 px-3 py-2 font-semibold text-amber-900">
              <strong>Scheduled Maintenance Plans:</strong> Flexible weekly or monthly packages tailored to your needs.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
)

export const ConsultationSection = () => {
  return (
    // <section className="py-20 px-6 sm:px-12 bg-gradient-to-br from-[#f8fafc] to-white">
    <section className="py-20 px-6 sm:px-12 bg-gradient-to-br from-[#f8fafc] to-white mb-32">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <Image
              src="/images/poolcontact.jpg"
              alt="Pool consultation"
              width={600}
              height={400}
              className="rounded-2xl shadow-xl object-cover w-full h-80 lg:h-96"
              loading="lazy"
            />
          </div>
          
          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#11284B] leading-tight">
              Book Your Free Consultation
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Chat with us about your dream pool project
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-[#11284B] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0f2140] transition duration-200 shadow-lg hover:shadow-xl"
              >
                Contact Us
              </a>
              
              <a
                href="tel:+971501487330"
                className="inline-flex items-center justify-center gap-3 bg-[#38bdf8] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0ea5e9] transition duration-200 shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                +050 148 7330
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
