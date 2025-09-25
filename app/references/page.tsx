"use client"
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const ReferencesPage = () => {
  const projects = [
    { name: "Palm Jumeirah", description: "120 residential villas" },
    { name: "Arabian Ranches", description: "Meadows (65 residential villas)" },
    { name: "Jumeirah Park", description: "80 residential villas" },
    { name: "Trident Bayside", description: "Dubai" },
    { name: "Irisbay", description: "Dubai" },
    { name: "West Avenue Tower", description: "Dubai Marina" },
    { name: "Wasl Properties", description: "Dubai" },
    { name: "Green Land Residence", description: "Dubai" },
    { name: "Jumeirah", description: "175 residential pools" },
    { name: "May Residence", description: "Dubai" },
    { name: "West Side Marina", description: "Dubai" },
    { name: "Plaza Tower", description: "Dubai" },
    { name: "Trident Marina Scape", description: "Dubai" },
    { name: "Trident Grand Residents", description: "Dubai" },
    { name: "Olympic Park 1", description: "Sports City" },
    { name: "Olympic Park 2", description: "Sports City" },
    { name: "Hamza Tower", description: "Sports City" },
    { name: "Qasr Al Saba 1", description: "Production City" },
    { name: "Qasr Al Saba 2", description: "Production City" },
    { name: "Qasr Al Saba 3", description: "Production City" },
    { name: "Astoria Residence", description: "JVC, Dubai" },
    { name: "Crystal Residence", description: "JVC, Dubai" },
    { name: "Noora Residence", description: "JVC, Dubai" },
    { name: "Pulse Smart Residence", description: "JVC, Dubai" },
    { name: "Laya Residence", description: "JVC, Dubai" },
    { name: "The Polo Town House Club", description: "Meydan" },
    { name: "Marina Sail", description: "Marina Dubai" },
    { name: "Avenue Residence 1", description: "Dubai" }
  ];

  return (
    <main>
      <section className="relative bg-gradient-to-r from-[#e0f2fe] to-white">
        <div className="px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#11284B] tracking-tight">References</h1>
          <p className="mt-4 text-gray-700 max-w-2xl">Our extensive portfolio of completed projects across Dubai&apos;s most prestigious locations.</p>
        </div>
      </section>

      <section className="relative px-6 sm:px-12 py-10 max-w-7xl mx-auto">
        <motion.div 
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="/images/refpool.jpg"
            alt="Pool reference background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="relative">
          <motion.h3 
            className="text-2xl font-bold text-[#11284B] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Our Client Portfolio
          </motion.h3>
            
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {projects.map((project, index) => (
              <motion.div 
                key={project.name}
                className="bg-[#0e223f]/90 text-white rounded-lg border border-white/10 p-4 hover:shadow-2xl hover:bg-[#12305a] transition-all duration-300 cursor-pointer"
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.7 + (index * 1.0),
                  ease: "easeOut"
                }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.h4 
                  className="font-semibold text-white mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + (index * 1.0) }}
                >
                  {project.name}
                </motion.h4>
                <motion.p 
                  className="text-sm text-gray-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 + (index * 1.0) }}
                >
                  {project.description}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default ReferencesPage