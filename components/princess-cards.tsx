"use client"

import { motion } from "framer-motion"
import { Sparkles } from "./sparkles"
import { Fireflies } from "./fireflies"

export function PrincessCards() {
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
        Nuestro Cuento de Hadas
      </motion.h2>
      
      <motion.p
        className="text-center text-muted-foreground mb-12 text-lg max-w-xl mx-auto"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Como en las películas más hermosas, nuestra historia está llena de magia
      </motion.p>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Rapunzel Card */}
        <motion.div
          className="relative overflow-hidden rounded-2xl p-6 md:p-8 min-h-[400px] flex flex-col justify-end"
          style={{
            background: "linear-gradient(180deg, rgba(138,43,226,0.2) 0%, rgba(75,0,130,0.4) 50%, rgba(25,25,112,0.6) 100%)",
            boxShadow: "0 0 40px rgba(255,215,0,0.3), inset 0 0 60px rgba(255,215,0,0.1)",
          }}
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 0 60px rgba(255,215,0,0.5), inset 0 0 80px rgba(255,215,0,0.15)",
          }}
        >
          {/* Sparkles for Rapunzel theme */}
          <Sparkles count={25} />
          
          {/* Floating lanterns silhouette */}
          <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none opacity-40">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-6 h-8 rounded-full"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${20 + Math.random() * 40}%`,
                  background: "radial-gradient(circle, rgba(255,215,0,0.8) 0%, rgba(255,165,0,0.4) 60%, transparent 100%)",
                  filter: "blur(1px)",
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  delay: i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
          
          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                  boxShadow: "0 0 20px rgba(255,215,0,0.5)",
                }}
              >
                <svg className="w-6 h-6 text-amber-900" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-yellow-300">Rapunzel</h3>
            </div>
            
            <p className="text-lg leading-relaxed text-amber-100">
              Como Rapunzel y Eugene, dejamos que las linternas nos guíen hacia nuestros sueños. 
              Juntos salimos de nuestra torre, descubrimos el mundo y encontramos que la verdadera 
              aventura es estar uno al lado del otro. Vos sos mi nuevo sueño.
            </p>
            
            <motion.div
              className="mt-4 flex items-center gap-2 text-yellow-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-xl">✨</span>
              <span className="italic">{"\"Por fin veo la luz\""}</span>
              <span className="text-xl">✨</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Tiana Card */}
        <motion.div
          className="relative overflow-hidden rounded-2xl p-6 md:p-8 min-h-[400px] flex flex-col justify-end"
          style={{
            background: "linear-gradient(180deg, rgba(0,100,0,0.2) 0%, rgba(0,60,60,0.4) 50%, rgba(0,30,30,0.6) 100%)",
            boxShadow: "0 0 40px rgba(150,255,150,0.2), inset 0 0 60px rgba(150,255,150,0.05)",
          }}
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 0 60px rgba(150,255,150,0.3), inset 0 0 80px rgba(150,255,150,0.1)",
          }}
        >
          {/* Fireflies for Tiana theme */}
          <Fireflies count={20} />
          
          {/* Stars background */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 60}%`,
                }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
          
          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #98FB98 0%, #32CD32 100%)",
                  boxShadow: "0 0 20px rgba(150,255,150,0.5)",
                }}
              >
                <svg className="w-6 h-6 text-green-900" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5l7.51-3.49L17.5 6.5 9.99 9.99 6.5 17.5zm5.5-6.6c.61 0 1.1.49 1.1 1.1s-.49 1.1-1.1 1.1-1.1-.49-1.1-1.1.49-1.1 1.1-1.1z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-green-300">Tiana</h3>
            </div>
            
            <p className="text-lg leading-relaxed text-green-100">
              Como Tiana y Naveen, aprendimos que los sueños se construyen juntos, con trabajo 
              y amor. Las luciérnagas iluminan nuestro camino mientras construimos algo hermoso. 
              Vos sos mi Evangeline, la estrella que siempre busco en el cielo.
            </p>
            
            <motion.div
              className="mt-4 flex items-center gap-2 text-green-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <span className="text-xl">🌟</span>
              <span className="italic">{"\"Ma Belle Evangeline\""}</span>
              <span className="text-xl">🌟</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
