"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const loveNotes = [
  {
    id: "lantern",
    icon: "🏮",
    note: "Eres mi lugar favorito en el mundo 💛",
    color: "rgba(255,215,0,0.3)",
    glowColor: "rgba(255,215,0,0.5)",
  },
  {
    id: "frog",
    icon: "🐸",
    note: "Elegiría nuestra historia mil veces.",
    color: "rgba(150,255,150,0.3)",
    glowColor: "rgba(150,255,150,0.5)",
  },
  {
    id: "crown",
    icon: "👑",
    note: "Eres mi cuento de hadas real.",
    color: "rgba(255,200,100,0.3)",
    glowColor: "rgba(255,200,100,0.5)",
  },
  {
    id: "flower",
    icon: "🌸",
    note: "Cada día a tu lado es mágico.",
    color: "rgba(255,182,193,0.3)",
    glowColor: "rgba(255,182,193,0.5)",
  },
]

export function HiddenLoveNotes() {
  const [activeNote, setActiveNote] = useState<string | null>(null)

  return (
    <motion.section
      className="py-20 px-4"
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
        Secretos Escondidos
      </motion.h2>
      
      <motion.p
        className="text-center text-muted-foreground mb-12 text-lg max-w-md mx-auto"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Toca cada objeto para descubrir mensajes especiales
      </motion.p>

      <div className="max-w-2xl mx-auto flex flex-wrap justify-center gap-8">
        {loveNotes.map((item, index) => (
          <motion.div
            key={item.id}
            className="relative"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + index * 0.1 }}
          >
            <motion.button
              onClick={() => setActiveNote(activeNote === item.id ? null : item.id)}
              className="relative w-20 h-20 rounded-full flex items-center justify-center text-4xl cursor-pointer"
              style={{
                background: item.color,
                boxShadow: `0 0 20px ${item.glowColor}`,
              }}
              whileHover={{ 
                scale: 1.2,
                boxShadow: `0 0 40px ${item.glowColor}`,
              }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  delay: index * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              }}
            >
              {/* Pulsing glow */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: item.glowColor }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <span className="relative z-10">{item.icon}</span>
            </motion.button>

            {/* Love note popup */}
            <AnimatePresence>
              {activeNote === item.id && (
                <motion.div
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-4 rounded-lg text-center"
                  style={{
                    background: "linear-gradient(135deg, #F5E6D3 0%, #E8D4B8 100%)",
                    boxShadow: `0 0 30px ${item.glowColor}, 0 10px 40px rgba(0,0,0,0.3)`,
                  }}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  transition={{ type: "spring", damping: 20 }}
                >
                  {/* Arrow */}
                  <div 
                    className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
                    style={{
                      borderLeft: "10px solid transparent",
                      borderRight: "10px solid transparent",
                      borderTop: "10px solid #E8D4B8",
                    }}
                  />
                  <p className="text-lg font-medium" style={{ color: "#4A3C2A" }}>
                    {item.note}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
