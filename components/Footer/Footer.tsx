import React from 'react';
import { PiSwimmingPoolDuotone, PiPhoneCallLight } from 'react-icons/pi';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#11284B] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#38bdf8] text-white flex items-center justify-center">
                <PiSwimmingPoolDuotone className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold font-montserrat">AQUA POOLS</span>
            </div>
            <p className="text-gray-300 text-sm">
              Dubai&apos;s leading swimming pool construction company, creating stunning aquatic paradises across the UAE for over 24 years.
            </p>
            <div className="flex gap-4">
              <FaFacebook className="w-5 h-5 text-gray-400 hover:text-[#38bdf8] cursor-pointer transition-colors" />
              <FaInstagram className="w-5 h-5 text-gray-400 hover:text-[#38bdf8] cursor-pointer transition-colors" />
              <FaTwitter className="w-5 h-5 text-gray-400 hover:text-[#38bdf8] cursor-pointer transition-colors" />
              <FaYoutube className="w-5 h-5 text-gray-400 hover:text-[#38bdf8] cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#38bdf8]">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#38bdf8]">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer transition-colors">Pool Construction</li>
              <li className="hover:text-white cursor-pointer transition-colors">Pool Maintenance</li>
              <li className="hover:text-white cursor-pointer transition-colors">Pool Renovation</li>
              <li className="hover:text-white cursor-pointer transition-colors">Water Features</li>
              <li className="hover:text-white cursor-pointer transition-colors">Pool Equipment</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#38bdf8]">Contact Info</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-2">
                <PiPhoneCallLight className="w-4 h-4 text-[#38bdf8]" />
                <p>+971-501487330</p>
              </div>
              <p>nair_sudheesh@yahoo.com</p>
              <p>P.O Box :215092<br />Dubai, UAE</p>
            </div>
          </div>
        </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Aqua Magic Pool. All rights reserved. Licensed in Dubai, UAE.Developed by  <a href="https://www.zybotix.app/" target="_blank" rel="noopener noreferrer" className="text-[#38bdf8] hover:text-white transition-colors">ZYBOTIX</a></p>
          </div>
      </div>
    </footer>
  );
};

export default Footer;