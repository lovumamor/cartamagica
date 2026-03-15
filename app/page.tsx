"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Stars } from "@/components/stars"
import { FloatingLanterns } from "@/components/floating-lanterns"
import { OpeningLantern } from "@/components/opening-lantern"
import { ParchmentLetter } from "@/components/parchment-letter"
import { PhotoGallery } from "@/components/photo-gallery"
import { SpecialMemory } from "@/components/special-memory"
import { PrincessCards } from "@/components/princess-cards"
import { HiddenLoveNotes } from "@/components/hidden-love-notes"
import { FinalScene } from "@/components/final-scene"
import { BackgroundMusic } from "@/components/background-music"

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false)
  const [isLanternAnimating, setIsLanternAnimating] = useState(false)
  const [showContent, setShowContent] = useState(false)

  const handleLanternClick = () => {
    if (isLanternAnimating) return
    setIsLanternAnimating(true)
    setHasStarted(true)
    
    // Show content after lantern animation
    setTimeout(() => {
      setShowContent(true)
    }, 2000)
  }

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background Music */}
      <BackgroundMusic isPlaying={hasStarted} />

      {/* Opening Screen */}
      <AnimatePresence>
        {!showContent && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            {/* Stars in the night sky */}
            <Stars count={100} />
            
            {/* Released lanterns animation */}
            {isLanternAnimating && (
              <FloatingLanterns count={40} isReleasing={true} />
            )}

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center text-center px-4">
              {/* Title */}
              <motion.h1
                className="text-2xl md:text-4xl font-semibold text-primary mb-8 md:mb-12"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{
                  textShadow: "0 0 30px rgba(255,215,0,0.5)",
                }}
              >
                Para la princesa más hermosa de mi historia 💛
              </motion.h1>

              {/* Main lantern */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <OpeningLantern 
                  onClick={handleLanternClick} 
                  isAnimating={isLanternAnimating} 
                />
              </motion.div>

              {/* Instruction */}
              <motion.p
                className="mt-8 md:mt-12 text-lg md:text-xl text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: isLanternAnimating ? 0 : 1 }}
                transition={{ delay: 1.2 }}
              >
                Toca la linterna para comenzar nuestra historia
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Persistent background elements */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <Stars count={60} />
            <div className="opacity-30">
              <FloatingLanterns count={10} />
            </div>
          </div>

          {/* Content sections */}
          <div className="relative z-10">
            {/* Love Letter */}
            <ParchmentLetter />

            {/* Decorative divider */}
            <div className="flex justify-center py-8">
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-primary/50" />
                <span className="text-2xl">✨</span>
                <div className="w-20 h-px bg-gradient-to-l from-transparent to-primary/50" />
              </motion.div>
            </div>

            {/* Photo Gallery */}
            <PhotoGallery />

            {/* Decorative divider */}
            <div className="flex justify-center py-8">
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-primary/50" />
                <span className="text-2xl">🏮</span>
                <div className="w-20 h-px bg-gradient-to-l from-transparent to-primary/50" />
              </motion.div>
            </div>

            {/* Special Memory */}
            <SpecialMemory />

            {/* Decorative divider */}
            <div className="flex justify-center py-8">
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-primary/50" />
                <span className="text-2xl">👑</span>
                <div className="w-20 h-px bg-gradient-to-l from-transparent to-primary/50" />
              </motion.div>
            </div>

            {/* Princess Cards */}
            <PrincessCards />

            {/* Decorative divider */}
            <div className="flex justify-center py-8">
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-primary/50" />
                <span className="text-2xl">🌸</span>
                <div className="w-20 h-px bg-gradient-to-l from-transparent to-primary/50" />
              </motion.div>
            </div>

            {/* Hidden Love Notes */}
            <HiddenLoveNotes />

            {/* Final Scene */}
            <FinalScene />

            {/* Footer */}
            <footer className="py-8 text-center">
              <motion.p
                className="text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Hecho con todo el amor del mundo 💛
              </motion.p>
            </footer>
          </div>
        </motion.div>
      )}
    </main>
  )
}
