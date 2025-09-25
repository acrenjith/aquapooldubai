"use client"
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const ProjectsPage = () => {
  const projects = [
    { name: "Palm Jumeirah", description: "Dubai", detail: "Luxury residential pool design and construction" },
    { name: "Arabian Ranches", description: "Dubai", detail: "Family-friendly pool solutions" },
    { name: "Jumeirah Park", description: "Dubai", detail: "Modern residential pool installations" },
    { name: "Trident Bayside Residence", description: "Dubai", detail: "Premium waterfront pool design" },
    { name: "Irisbay", description: "Dubai", detail: "Contemporary pool architecture" },
    { name: "West Avenue Tower", description: "Dubai Marina", detail: "High-rise residential pool systems" },
    { name: "Wasl Properties", description: "Dubai", detail: "Multi-unit residential developments" },
    { name: "Green Land Residence", description: "Dubai", detail: "Eco-friendly pool solutions" },
    { name: "Jumeirah", description: "175 residential pools", detail: "Large-scale residential project" },
    { name: "May Residence", description: "Dubai", detail: "Luxury residential pool design" },
    { name: "West Side Marina", description: "Dubai", detail: "Marina-front pool installations" },
    { name: "Plaza Tower", description: "Dubai", detail: "Commercial and residential pools" },
    { name: "Trident Marina Scape", description: "Dubai", detail: "Marina lifestyle pool design" },
    { name: "Trident Grand Residents", description: "Dubai", detail: "Premium residential maintenance" },
    { name: "Olympic Park 1", description: "Sports City", detail: "Sports facility pool maintenance" },
    { name: "Olympic Park 2", description: "Sports City", detail: "Athletic pool systems" },
    { name: "Hamza Tower", description: "Sports City", detail: "Residential tower pool services" },
    { name: "Qasr Al Saba 1", description: "Production City", detail: "Commercial pool maintenance" },
    { name: "Qasr Al Saba 2", description: "Production City", detail: "Multi-building pool services" },
    { name: "Qasr Al Saba 3", description: "Production City", detail: "Complete pool management" },
    { name: "Astoria Residence", description: "JVC, Dubai", detail: "Modern residential pool care" },
    { name: "Crystal Residence", description: "JVC, Dubai", detail: "Luxury residential maintenance" },
    { name: "Noora Residence", description: "JVC, Dubai", detail: "Premium pool services" },
    { name: "Pulse Smart Residence", description: "JVC, Dubai", detail: "Smart pool technology integration" },
    { name: "Laya Residence", description: "JVC, Dubai", detail: "Contemporary pool maintenance" },
    { name: "The Polo Town House Club", description: "Meydan", detail: "Exclusive club pool services" },
    { name: "Marina Sail", description: "Marina Dubai", detail: "Marina lifestyle pool care" },
    { name: "Avenue Residence 1", description: "Dubai", detail: "Urban residential pool solutions" }
  ];

  return (
    <main>
      <section className="relative bg-gradient-to-r from-[#e0f2fe] to-white">
        <div className="px-6 sm:px-12 py-12 sm:py-16 max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#11284B] tracking-tight">Projects</h1>
          <p className="mt-4 text-gray-700 max-w-2xl">Explore our portfolio of residential and commercial pools built with precision and care.</p>
        </div>
      </section>

      <section className="relative px-6 sm:px-12 py-10 max-w-7xl mx-auto">
        <motion.div 
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="/images/dubaipool.jpg"
            alt="Dubai pool background"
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
            Our Project Portfolio
          </motion.h3>
          
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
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
                  className="font-semibold text-white mb-1 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + (index * 1.0) }}
                >
                  {project.name}
                </motion.h4>
                <motion.p 
                  className="text-xs text-gray-200 mb-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 + (index * 1.0) }}
                >
                  {project.description}
                </motion.p>
                <motion.p 
                  className="text-xs text-gray-300 leading-tight"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0 + (index * 1.0) }}
                >
                  {project.detail}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default ProjectsPage