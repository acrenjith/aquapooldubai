"use client"
import React, { useMemo, useState } from 'react'
import Image from 'next/image'

const ServicesPage = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [projectType, setProjectType] = useState("Residential")
  const [features, setFeatures] = useState<string[]>([])

  const featureOptions = [
    "Pool Construction",
    "Pool Maintenance",
    "Pool Renovation",
    "Water Features",
    "Pool Equipment"
  ]

  const toggleFeature = (f: string) => {
    setFeatures((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    )
  }

  const isValid = useMemo(() => {
    return name.trim().length >= 2 && /[0-9+)(\-\s]{6,}/.test(phone)
  }, [name, phone])

  const handleWhatsAppSubmit = () => {
    if (!isValid) return
    const lines = [
      `New Quote Request`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Project Type: ${projectType}`,
      `Features: ${features.length ? features.join(", ") : "N/A"}`
    ]
    const text = encodeURIComponent(lines.join("\n"))
    const url = `https://wa.me/971501487330?text=${text}`
    window.open(url, "_blank")
  }

  return (
    <main>
      <section className="relative bg-gradient-to-r from-[#e0f2fe] to-white">
        <div className="px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#11284B] tracking-tight">Professional Pool Services</h1>
            <p className="mt-4 text-gray-700 max-w-2xl">From routine maintenance to complete restorations, we keep your pool beautiful, safe, and crystal clear—year round.</p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setIsOpen(true)} className="inline-block bg-[#11284B] text-white px-5 py-2.5 rounded-md hover:bg-[#0f2140] transition">Get a Quote</button>
              <a href="/projects" className="inline-block border border-[#11284B] text-[#11284B] px-5 py-2.5 rounded-md hover:bg-[#11284B] hover:text-white transition">View Projects</a>
            </div>
          </div>
          <div className="relative h-60 sm:h-72 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow">
            <Image src="/images/poolm1.jpg" alt="Pool maintenance skimming" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-12 py-10 max-w-7xl mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl bg-amber-50/80 border border-amber-100 shadow-sm p-6 md:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#11284B]">Swimming Pool Maintenance</h2>

            <ul className="mt-6 space-y-3 list-disc pl-6 text-gray-800">
              <li>General Pool Maintenance (one-time, monthly or yearly).</li>
              <li>Leak Detection & Rectification</li>
              <li>Swimming pool water proofing and tile installation.</li>
              <li>Is your pool leaking? We can source out the problem and fix it!! <span className="font-semibold">Old to New Restoration!</span></li>
              <li>Want to transform your old pool into something stunning? We can help!!</li>
              <li>Chemicals, cleaners, pumps, water features, heaters, etc…</li>
            </ul>

            <div className="mt-10 grid lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-4 text-gray-800 leading-7">
                <p className="font-semibold tracking-wide">AQUA MAGIC CLEANING SERVICES — the clear choice.</p>
                <p>AQUA Magic offers affordable pool maintenance. We are an A-to-Z pool repair company serving most areas of Dubai. Give us a try and let us show you what “Pool Care” really means. Call us today for a no-obligation consultation.</p>
                <p className="font-semibold">Pool Care</p>
                <p>If you are looking for hassle-free maintenance, let our trained professionals take care of all your pool needs.</p>
                <p>Our highly professional customer-support staff is educated on a regular basis on pool-related matters and is ready to take your calls, comments, and complaints.</p>
              </div>
              <div className="relative h-56 sm:h-72 md:h-80 rounded-xl overflow-hidden shadow">
                <Image src="/images/poolm2.png" alt="Technician servicing pool equipment" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Form Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <button aria-label="Close" onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/50" />
          {/* Dialog */}
          <div className="relative w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-5 sm:p-6 mx-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-[#11284B]">Get a Quick Quote</h3>
                <p className="text-sm text-gray-600">Share a few details and get a fast response.</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Your name" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#38bdf8]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="e.g. +971 50 123 4567" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#38bdf8]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Project Type</label>
                <select value={projectType} onChange={(e) => setProjectType(e.target.value)} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#38bdf8]">
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Villa</option>
                  <option>Apartment</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700 mb-2">Features</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {featureOptions.map((f) => (
                    <label key={f} className={`flex items-center gap-2 rounded-md border px-3 py-2 cursor-pointer ${features.includes(f) ? 'border-[#38bdf8] bg-[#e6f6fe]' : 'border-gray-300'}`}>
                      <input type="checkbox" checked={features.includes(f)} onChange={() => toggleFeature(f)} className="accent-[#38bdf8]" />
                      <span className="text-sm text-gray-800">{f}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                disabled={!isValid}
                onClick={handleWhatsAppSubmit}
                className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-white transition ${isValid ? 'bg-[#25D366] hover:bg-[#1ebe57]' : 'bg-gray-300 cursor-not-allowed'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-4 h-4 fill-current"><path d="M380.9 97.1C339 55.1 283.2 32 224.8 32 106.9 32 12 126.9 12 244.8c0 42.1 11 83.1 32 119.2L0 480l118.8-43.8c35.2 19.2 74.8 29.2 115.9 29.2h.1c117.9 0 212.8-94.9 212.8-212.8 0-58.4-23.1-114.2-66.1-156.3zM224.8 438c-36.8 0-72.8-9.9-104.1-28.6l-7.4-4.4-70.5 26 25.2-68.4-4.8-7.9C45.3 323.5 36.8 284.7 36.8 244.8c0-103.8 84.2-188 188-188 50.2 0 97.4 19.5 132.9 55s55 82.9 55 132.9c0 103.8-84.2 188-188.1 188zm101.3-138.5c-5.5-2.8-32.5-16.1-37.5-17.9-5-1.8-8.7-2.8-12.4 2.8s-14.2 17.9-17.4 21.7c-3.2 3.7-6.4 4.2-11.9 1.4-32.5-16.1-53.8-28.8-75.2-65.3-5.7-9.8 5.7-9.1 16.3-30.2 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.4-29.9-17-40.9-4.5-10.8-9.1-9.3-12.4-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5 5.5-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 38.9 59.4 94.2 83.2 35 15.1 48.7 16.4 66.3 13.8 10.7-1.6 32.5-13.3 37.1-26.1 4.6-12.8 4.6-23.7 3.2-26.1-1.3-2.3-5-3.7-10.5-6.5z"/></svg>
                Submit via WhatsApp
              </button>
              <button onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center rounded-md px-5 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50">Close</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default ServicesPage


