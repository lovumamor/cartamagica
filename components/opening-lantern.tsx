"use client"

import { motion } from "framer-motion"

interface OpeningLanternProps {
  onClick: () => void
  isAnimating: boolean
}

export function OpeningLantern({ onClick, isAnimating }: OpeningLanternProps) {
  return (
    <motion.div
      className="cursor-pointer relative"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={isAnimating ? { y: -500, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: isAnimating ? 3 : 0.3, ease: "easeOut" }}
    >
      {/* Pulsing glow effect */}
      <motion.div
        className="absolute inset-0 -m-8 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,200,100,0.4) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Main lantern */}
      <div className="relative w-32 h-40 md:w-40 md:h-52">
        {/* Warm glow behind */}
        <div 
          className="absolute inset-0 -m-4 rounded-full blur-2xl"
          style={{
            background: "radial-gradient(circle, rgba(255,180,80,0.6) 0%, rgba(255,150,50,0.3) 50%, transparent 70%)",
          }}
        />
        
        <svg
          viewBox="0 0 80 104"
          className="w-full h-full drop-shadow-2xl"
          style={{ filter: "drop-shadow(0 0 20px rgba(255,180,80,0.8))" }}
        >
          {/* Main lantern body */}
          <ellipse cx="40" cy="52" rx="32" ry="40" fill="url(#mainLanternGradient)" />
          
          {/* Top cap/handle */}
          <rect x="30" y="8" width="20" height="12" rx="3" fill="#8B4513" />
          <rect x="36" y="2" width="8" height="8" rx="2" fill="#A0522D" />
          
          {/* Inner glow */}
          <ellipse cx="40" cy="52" rx="24" ry="32" fill="url(#mainInnerGlow)" opacity="0.8" />
          
          {/* Decorative pattern */}
          <path d="M 20 52 Q 40 20 60 52" stroke="#D4A574" strokeWidth="1" fill="none" opacity="0.6" />
          <path d="M 20 52 Q 40 84 60 52" stroke="#D4A574" strokeWidth="1" fill="none" opacity="0.6" />
          <path d="M 40 20 L 40 84" stroke="#D4A574" strokeWidth="0.5" opacity="0.4" />
          
          {/* Bottom tassel */}
          <rect x="38" y="92" width="4" height="8" fill="#8B4513" />
          <circle cx="40" cy="102" r="3" fill="#CD853F" />
          
          <defs>
            <radialGradient id="mainLanternGradient" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF8DC" />
              <stop offset="30%" stopColor="#FFE4B5" />
              <stop offset="60%" stopColor="#FFD700" />
              <stop offset="85%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#CD853F" />
            </radialGradient>
            <radialGradient id="mainInnerGlow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFFACD" />
              <stop offset="50%" stopColor="#FFE4B5" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  )
}
