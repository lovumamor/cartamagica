"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Glowing Firefly Icon Component
function FireflyIcon({ isPlaying, isPaused }: { isPlaying: boolean; isPaused: boolean }) {
  return (
    <motion.div
      className="relative w-8 h-8"
      animate={isPlaying && !isPaused ? {
        scale: [1, 1.1, 1],
      } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Firefly body */}
      <svg viewBox="0 0 32 32" className="w-full h-full">
        {/* Wings */}
        <motion.ellipse
          cx="10"
          cy="14"
          rx="6"
          ry="8"
          fill="rgba(255,215,0,0.2)"
          stroke="rgba(255,215,0,0.4)"
          strokeWidth="0.5"
          animate={isPlaying && !isPaused ? {
            rx: [6, 5, 6],
            ry: [8, 9, 8],
          } : {}}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
        <motion.ellipse
          cx="22"
          cy="14"
          rx="6"
          ry="8"
          fill="rgba(255,215,0,0.2)"
          stroke="rgba(255,215,0,0.4)"
          strokeWidth="0.5"
          animate={isPlaying && !isPaused ? {
            rx: [6, 5, 6],
            ry: [8, 9, 8],
          } : {}}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
        {/* Body */}
        <ellipse cx="16" cy="16" rx="4" ry="6" fill="rgba(60,40,20,0.9)" />
        {/* Glowing abdomen */}
        <motion.ellipse
          cx="16"
          cy="20"
          rx="3"
          ry="4"
          animate={isPlaying && !isPaused ? {
            fill: ["rgba(180,255,100,0.9)", "rgba(255,255,150,1)", "rgba(180,255,100,0.9)"],
          } : {
            fill: "rgba(100,100,50,0.5)"
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        {/* Eyes */}
        <circle cx="14" cy="12" r="1" fill="rgba(255,215,0,0.8)" />
        <circle cx="18" cy="12" r="1" fill="rgba(255,215,0,0.8)" />
        {/* Antennae */}
        <path d="M14 10 Q12 6 10 5" stroke="rgba(60,40,20,0.8)" strokeWidth="0.8" fill="none" />
        <path d="M18 10 Q20 6 22 5" stroke="rgba(60,40,20,0.8)" strokeWidth="0.8" fill="none" />
      </svg>
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(180,255,100,0.6) 0%, transparent 70%)",
          filter: "blur(4px)",
        }}
        animate={isPlaying && !isPaused ? {
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.3, 1],
        } : {
          opacity: 0.2,
          scale: 1,
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.div>
  )
}

// Floating mini fireflies around the player
function MiniFireflies() {
  const fireflies = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    delay: i * 0.5,
    duration: 3 + Math.random() * 2,
    size: 2 + Math.random() * 2,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      {fireflies.map((firefly) => (
        <motion.div
          key={firefly.id}
          className="absolute rounded-full"
          style={{
            width: firefly.size,
            height: firefly.size,
            background: "radial-gradient(circle, rgba(180,255,100,0.9) 0%, rgba(255,255,150,0.6) 50%, transparent 100%)",
            boxShadow: "0 0 6px rgba(180,255,100,0.8)",
            left: "50%",
            top: "50%",
          }}
          animate={{
            x: [0, 20, -15, 25, -10, 0],
            y: [0, -25, -10, -30, -15, 0],
            opacity: [0, 1, 0.6, 1, 0.4, 0],
            scale: [0.5, 1, 0.8, 1.2, 0.6, 0.5],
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

export function BackgroundMusic({ isPlaying }: { isPlaying: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [volume, setVolume] = useState(0.25)
  const [hasStarted, setHasStarted] = useState(false)
  const [showVolumeSlider, setShowVolumeSlider] = useState(false)
  const targetVolumeRef = useRef(0.25)

  // Smooth fade in function
  const fadeIn = useCallback((targetVolume: number, duration: number = 2500) => {
    if (!audioRef.current) return
    
    const audio = audioRef.current
    audio.volume = 0
    
    const steps = 50
    const stepDuration = duration / steps
    const volumeStep = targetVolume / steps
    let currentStep = 0

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current)
    }

    fadeIntervalRef.current = setInterval(() => {
      currentStep++
      const newVolume = Math.min(volumeStep * currentStep, targetVolume)
      audio.volume = newVolume
      
      if (currentStep >= steps) {
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current)
        }
      }
    }, stepDuration)
  }, [])

  // Start music when lantern is clicked
  useEffect(() => {
    if (isPlaying && !hasStarted) {
      setHasStarted(true)
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          fadeIn(targetVolumeRef.current)
        }).catch(() => {
          // Autoplay was prevented
        })
      }
    }
  }, [isPlaying, hasStarted, fadeIn])

  // Clean up fade interval on unmount
  useEffect(() => {
    return () => {
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current)
      }
    }
  }, [])

  const togglePlayPause = () => {
    if (!audioRef.current) return
    
    if (isPaused) {
      audioRef.current.play()
      setIsPaused(false)
    } else {
      audioRef.current.pause()
      setIsPaused(true)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    targetVolumeRef.current = newVolume
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  return (
    <>
      {/* Audio element - Ma Belle Evangeline Spanish version */}
      {/* Note: Replace this URL with the actual licensed audio file */}
      <audio
        ref={audioRef}
        src="/audio/ma-belle-evangeline-spanish.mp3"
        loop
        preload="auto"
      />
      
      <AnimatePresence>
        {hasStarted && (
          <motion.div
            className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Volume slider - appears on hover/click */}
            <AnimatePresence>
              {showVolumeSlider && (
                <motion.div
                  className="relative px-4 py-3 rounded-2xl"
                  style={{
                    background: "linear-gradient(135deg, rgba(30,40,60,0.95) 0%, rgba(20,25,40,0.95) 100%)",
                    boxShadow: "0 0 20px rgba(180,255,100,0.2), 0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
                    backdropFilter: "blur(15px)",
                    border: "1px solid rgba(180,255,100,0.2)",
                  }}
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                >
                  {/* Song title */}
                  <p className="text-xs text-center mb-2 font-medium" style={{ color: "rgba(180,255,100,0.9)" }}>
                    Ma Belle Evangeline
                  </p>
                  <p className="text-[10px] text-center mb-3 text-muted-foreground">
                    Arturo Mercado
                  </p>
                  
                  {/* Volume control */}
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" style={{ color: "rgba(180,255,100,0.7)" }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                    </svg>
                    <input
                      type="range"
                      min="0"
                      max="0.5"
                      step="0.01"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-24 h-1.5 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, rgba(180,255,100,0.8) 0%, rgba(180,255,100,0.8) ${volume * 200}%, rgba(60,70,80,0.5) ${volume * 200}%, rgba(60,70,80,0.5) 100%)`,
                      }}
                    />
                    <svg className="w-5 h-5" style={{ color: "rgba(180,255,100,0.7)" }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                    </svg>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main music button */}
            <motion.button
              onClick={togglePlayPause}
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
              className="relative w-16 h-16 rounded-full flex items-center justify-center cursor-pointer"
              style={{
                background: "linear-gradient(135deg, rgba(30,50,40,0.9) 0%, rgba(20,35,30,0.95) 100%)",
                boxShadow: isPaused 
                  ? "0 0 15px rgba(180,255,100,0.1), 0 4px 15px rgba(0,0,0,0.4)"
                  : "0 0 30px rgba(180,255,100,0.4), 0 0 60px rgba(180,255,100,0.2), 0 4px 20px rgba(0,0,0,0.4)",
                border: `2px solid ${isPaused ? "rgba(180,255,100,0.2)" : "rgba(180,255,100,0.5)"}`,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Floating mini fireflies */}
              {!isPaused && <MiniFireflies />}
              
              {/* Firefly icon */}
              <FireflyIcon isPlaying={hasStarted} isPaused={isPaused} />

              {/* Play/Pause indicator */}
              <motion.div
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: isPaused 
                    ? "rgba(100,100,100,0.8)" 
                    : "linear-gradient(135deg, rgba(180,255,100,0.9) 0%, rgba(150,220,80,0.9) 100%)",
                  boxShadow: isPaused 
                    ? "none" 
                    : "0 0 10px rgba(180,255,100,0.6)",
                }}
              >
                {isPaused ? (
                  <svg className="w-3 h-3 text-foreground ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                ) : (
                  <svg className="w-2.5 h-2.5 text-background" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                  </svg>
                )}
              </motion.div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom styles for range input */}
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(180,255,100,1) 0%, rgba(150,220,80,1) 100%);
          box-shadow: 0 0 10px rgba(180,255,100,0.6);
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(180,255,100,1) 0%, rgba(150,220,80,1) 100%);
          box-shadow: 0 0 10px rgba(180,255,100,0.6);
          cursor: pointer;
          border: none;
        }
      `}</style>
    </>
  )
}
