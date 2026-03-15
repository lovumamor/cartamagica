"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Fireflies } from "./fireflies"
import Image from "next/image"

export function SpecialMemory() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.section
      className="min-h-screen flex flex-col items-center justify-center py-20 px-4"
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
        Un recuerdo de nuestra aventura ✨
      </motion.h2>
      
      <motion.p
        className="text-center text-muted-foreground mb-12 text-lg max-w-md"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Cada momento contigo es un tesoro que guardo en mi corazón
      </motion.p>

      {/* Magical button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="relative px-8 py-4 rounded-full text-lg font-semibold overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
          color: "#4A3C2A",
          boxShadow: "0 0 30px rgba(255,215,0,0.5), 0 4px 15px rgba(0,0,0,0.3)",
        }}
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 0 50px rgba(255,215,0,0.7), 0 6px 20px rgba(0,0,0,0.4)",
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        {/* Button glow animation */}
        <motion.div
          className="absolute inset-0 opacity-50"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
          }}
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <span className="relative z-10">Ver nuestro recuerdo</span>
      </motion.button>

      {/* Modal with memory photo */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            
            {/* Content */}
            <motion.div
              className="relative max-w-2xl w-full"
              initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0, rotate: 10 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fireflies around photo */}
              <Fireflies count={30} />
              
              {/* Glowing frame */}
              <div 
                className="relative p-4 rounded-lg"
                style={{
                  background: "linear-gradient(135deg, rgba(255,215,0,0.3) 0%, rgba(255,180,100,0.2) 100%)",
                  boxShadow: "0 0 60px rgba(255,215,0,0.4), inset 0 0 30px rgba(255,215,0,0.2)",
                }}
              >
                {/* Decorative frame border */}
                <div 
                  className="absolute inset-2 rounded-lg pointer-events-none"
                  style={{
                    border: "3px solid rgba(255,215,0,0.5)",
                    boxShadow: "inset 0 0 20px rgba(255,215,0,0.2)",
                  }}
                />
                
                {/* Photo container */}
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200">
                  <Image
                    src="/trip_memory.jpg"
                    alt="Nuestro recuerdo especial"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 700px"
                  />
                  
                  {/* Magical overlay */}
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "radial-gradient(circle at center, transparent 50%, rgba(0,0,0,0.2) 100%)",
                    }}
                  />
                </div>
                
                {/* Caption */}
                <motion.p
                  className="text-center mt-4 text-lg font-medium text-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Nuestra aventura juntos 💛
                </motion.p>
              </div>
              
              {/* Close hint */}
              <motion.p
                className="text-center mt-4 text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Toca fuera para cerrar
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
