"use client"

import { motion } from "framer-motion"
import { Sparkles } from "./sparkles"
import Image from "next/image"

const photos = [
  { id: 1, src: "/photo1.jpg", rotation: -5 },
  { id: 2, src: "/photo2.jpg", rotation: 3 },
  { id: 3, src: "/photo3.jpg", rotation: -3 },
  { id: 4, src: "/photo4.jpg", rotation: 4 },
  { id: 5, src: "/photo5.jpg", rotation: -2 },
]

export function PhotoGallery() {
  return (
    <motion.section
      className="min-h-screen py-20 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <motion.h2
        className="text-3xl md:text-4xl font-semibold text-center mb-4 text-primary"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Nuestros Recuerdos
      </motion.h2>
      
      <motion.p
        className="text-center text-muted-foreground mb-12 text-lg"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Momentos mágicos que atesoramos juntos
      </motion.p>

      {/* Fairytale board background */}
      <div 
        className="relative max-w-5xl mx-auto p-8 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(139,90,43,0.3) 0%, rgba(101,67,33,0.2) 100%)",
          boxShadow: "inset 0 0 40px rgba(0,0,0,0.3)",
        }}
      >
        <Sparkles count={20} />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="relative"
              initial={{ opacity: 0, y: 30, rotate: photo.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ 
                scale: 1.1, 
                rotate: 0, 
                zIndex: 10,
                transition: { duration: 0.3 }
              }}
            >
              {/* Polaroid frame */}
              <div 
                className="relative bg-white p-2 pb-10 rounded-sm shadow-xl cursor-pointer transition-shadow hover:shadow-2xl"
                style={{
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3), 0 0 15px rgba(255,200,100,0.2)",
                }}
              >
                {/* Hover glow */}
                <motion.div
                  className="absolute -inset-2 rounded-lg opacity-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, rgba(255,215,0,0.4) 0%, transparent 70%)",
                  }}
                  whileHover={{ opacity: 1 }}
                />
                
                {/* Photo placeholder */}
                <div className="relative aspect-square bg-gradient-to-br from-amber-100 to-amber-200 overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={`Recuerdo ${photo.id}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />
                  
                  {/* Photo overlay for magical effect */}
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: "linear-gradient(135deg, transparent 40%, rgba(255,215,0,0.3) 100%)",
                    }}
                  />
                </div>
                
                {/* Pin decoration */}
                <div 
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 30% 30%, #FFD700 0%, #DAA520 100%)",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
