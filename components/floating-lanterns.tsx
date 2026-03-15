"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Lantern {
  id: number
  x: number
  delay: number
  duration: number
  size: number
}

export function FloatingLanterns({ count = 30, isReleasing = false }: { count?: number; isReleasing?: boolean }) {
  const [lanterns, setLanterns] = useState<Lantern[]>([])

  useEffect(() => {
    const newLanterns: Lantern[] = []
    for (let i = 0; i < count; i++) {
      newLanterns.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 15 + Math.random() * 10,
        size: 30 + Math.random() * 40,
      })
    }
    setLanterns(newLanterns)
  }, [count])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {lanterns.map((lantern) => (
        <motion.div
          key={lantern.id}
          className="absolute"
          style={{ left: `${lantern.x}%` }}
          initial={{ 
            y: isReleasing ? "50vh" : "110vh", 
            opacity: 0,
            scale: 0.5
          }}
          animate={{ 
            y: "-20vh", 
            opacity: [0, 1, 1, 0.8, 0],
            scale: 1
          }}
          transition={{
            duration: lantern.duration,
            delay: isReleasing ? lantern.delay : lantern.delay + 0.5,
            repeat: isReleasing ? 0 : Infinity,
            ease: "easeOut",
          }}
        >
          <div
            className="relative"
            style={{ width: lantern.size, height: lantern.size * 1.3 }}
          >
            {/* Lantern glow */}
            <div 
              className="absolute inset-0 rounded-full blur-xl opacity-60"
              style={{
                background: "radial-gradient(circle, rgba(255,200,100,0.8) 0%, rgba(255,150,50,0.4) 50%, transparent 70%)",
              }}
            />
            {/* Lantern body */}
            <svg
              viewBox="0 0 40 52"
              className="w-full h-full drop-shadow-lg"
              style={{ filter: "drop-shadow(0 0 10px rgba(255,180,80,0.6))" }}
            >
              {/* Main lantern shape */}
              <ellipse cx="20" cy="26" rx="16" ry="20" fill="url(#lanternGradient)" />
              {/* Top cap */}
              <rect x="15" y="4" width="10" height="6" rx="2" fill="#8B4513" />
              {/* Inner glow */}
              <ellipse cx="20" cy="26" rx="12" ry="16" fill="url(#innerGlow)" opacity="0.7" />
              {/* Decorative lines */}
              <path d="M 10 26 Q 20 10 30 26" stroke="#D4A574" strokeWidth="0.5" fill="none" opacity="0.5" />
              <path d="M 10 26 Q 20 42 30 26" stroke="#D4A574" strokeWidth="0.5" fill="none" opacity="0.5" />
              <defs>
                <radialGradient id="lanternGradient" cx="50%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFE4B5" />
                  <stop offset="40%" stopColor="#FFD700" />
                  <stop offset="70%" stopColor="#FFA500" />
                  <stop offset="100%" stopColor="#CD853F" />
                </radialGradient>
                <radialGradient id="innerGlow" cx="50%" cy="40%" r="50%">
                  <stop offset="0%" stopColor="#FFFACD" />
                  <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
