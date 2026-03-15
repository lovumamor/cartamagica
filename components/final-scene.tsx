"use client"

import { motion } from "framer-motion"
import { Stars } from "./stars"
import { FloatingLanterns } from "./floating-lanterns"

export function FinalScene() {
  return (
    <motion.section
      className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Stars background */}
      <Stars count={80} />
      
      {/* Floating lanterns in background */}
      <div className="absolute inset-0 opacity-60">
        <FloatingLanterns count={15} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-2xl md:text-3xl leading-relaxed text-foreground mb-6">
            Las historias de princesas siempre hablan de magia…
          </p>
          <p className="text-2xl md:text-3xl leading-relaxed text-foreground mb-6">
            Pero la mía es especial porque es real,
          </p>
          <motion.p 
            className="text-3xl md:text-4xl font-semibold text-primary"
            animate={{
              textShadow: [
                "0 0 20px rgba(255,215,0,0.5)",
                "0 0 40px rgba(255,215,0,0.8)",
                "0 0 20px rgba(255,215,0,0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            porque te tengo a vos.
          </motion.p>
        </motion.div>

        {/* Final button */}
        <motion.button
          className="relative px-10 py-5 rounded-full text-xl font-semibold overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
            color: "#4A3C2A",
            boxShadow: "0 0 50px rgba(255,215,0,0.6), 0 4px 20px rgba(0,0,0,0.3)",
          }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 80px rgba(255,215,0,0.8), 0 6px 30px rgba(0,0,0,0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 opacity-40"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)",
            }}
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Sparkles around button */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2"
              style={{
                left: `${10 + i * 15}%`,
                top: i % 2 === 0 ? "-10px" : "auto",
                bottom: i % 2 !== 0 ? "-10px" : "auto",
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            >
              <svg viewBox="0 0 24 24" fill="#FFD700" className="w-full h-full">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
            </motion.div>
          ))}
          
          <span className="relative z-10">Para siempre con vos ✨</span>
        </motion.button>

        {/* Signature */}
        <motion.p
          className="mt-12 text-xl text-muted-foreground italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          Con todo mi amor, siempre 💛
        </motion.p>
      </div>
    </motion.section>
  )
}
