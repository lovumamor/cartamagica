"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Firefly {
  id: number
  x: number
  y: number
  delay: number
  duration: number
  size: number
}

export function Fireflies({ count = 20 }: { count?: number }) {
  const [fireflies, setFireflies] = useState<Firefly[]>([])

  useEffect(() => {
    const newFireflies: Firefly[] = []
    for (let i = 0; i < count; i++) {
      newFireflies.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 2 + Math.random() * 3,
        size: 3 + Math.random() * 5,
      })
    }
    setFireflies(newFireflies)
  }, [count])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {fireflies.map((firefly) => (
        <motion.div
          key={firefly.id}
          className="absolute rounded-full"
          style={{
            left: `${firefly.x}%`,
            top: `${firefly.y}%`,
            width: firefly.size,
            height: firefly.size,
            background: "radial-gradient(circle, rgba(180,255,150,1) 0%, rgba(150,255,100,0.6) 40%, transparent 70%)",
            boxShadow: "0 0 10px 3px rgba(180,255,150,0.5)",
          }}
          animate={{
            opacity: [0, 1, 0.5, 1, 0],
            x: [0, 20, -10, 15, 0],
            y: [0, -15, 10, -20, 0],
            scale: [1, 1.2, 0.8, 1.1, 1],
          }}
          transition={{
            duration: firefly.duration,
            delay: firefly.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
