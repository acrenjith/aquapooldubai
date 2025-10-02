import React from 'react'

const ContactPage = () => {
  return (
    <main>
      <section className="relative bg-gradient-to-r from-[#e0f2fe] to-white">
        <div className="px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#11284B] tracking-tight">Contact Us</h1>
          <p className="mt-4 text-gray-700 max-w-2xl">Get in touch with our team for professional pool services and consultations.</p>
        </div>
      </section>

      <section className="px-6 sm:px-12 py-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#11284B] mb-6">Get In Touch</h2>
              <p className="text-gray-700 mb-8">Ready to transform your pool experience? Contact our expert team for personalized service and professional consultation.</p>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#11284B] mb-4">Contact Person</h3>
                <p className="text-gray-700 font-medium">Mr. Sudeesh K. Nair</p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#11284B] mb-4">Phone Numbers</h3>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    <span className="font-medium">Mobile:</span> 
                    <a href="tel:+971501487330" className="text-[#38bdf8] hover:text-[#0ea5e9] ml-2">+971-501487330</a>
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Phone:</span> 
                    <a href="tel:+971501487330" className="text-[#38bdf8] hover:text-[#0ea5e9] ml-2">+971-501487330</a>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#11284B] mb-4">Email</h3>
                <p className="text-gray-700">
                  <a href="mailto:Nair_sudeesh@yahoo.com" className="text-[#38bdf8] hover:text-[#0ea5e9]">Nair_sudeesh@yahoo.com</a>
                </p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#11284B] mb-4">Website</h3>
                <p className="text-gray-700">
                  <a href="https://www.aquamagic.ae" target="_blank" rel="noopener noreferrer" className="text-[#38bdf8] hover:text-[#0ea5e9]">www.aquamagic.ae</a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-[#11284B] mb-6">Send us a Message</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#38bdf8] focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#38bdf8] focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#38bdf8] focus:border-transparent"
                  placeholder="Your phone number"
                />
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#38bdf8] focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="maintenance">Pool Maintenance</option>
                  <option value="construction">Pool Construction</option>
                  <option value="renovation">Pool Renovation</option>
                  <option value="cleaning">Pool Cleaning</option>
                  <option value="repair">Pool Repair</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#38bdf8] focus:border-transparent"
                  placeholder="Tell us about your project requirements..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-[#11284B] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#0f2140] transition duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
