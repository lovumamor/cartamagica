"use client"

import { motion } from "framer-motion"
import { Sparkles } from "./sparkles"

export function ParchmentLetter() {
  const letterText = `Holaaa mi amor, ¿cómo estás?

Sé que me tardé y que este último tiempo fui poco atento y poco detallista, perdón por eso. Pero más allá de todo quería que sepas que siempre te voy a amar con todo mi corazón.

Pasamos unos meses increíbles donde vivimos muchas cosas y pudimos mejorar en otras. Convivimos y viajamos solos a un país desconocido para vos y en parte para mí también. Nos arriesgamos y nos mandamos.

Quiero hacer hincapié en esto porque siento que somos valientes por haber ido así hacia lo desconocido tan rápido. Eso es tomar una decisión sin pensar demasiado, y al final fue una de las mejores decisiones que tuvimos, ¿o no?

A lo que quiero llegar es que siempre me tiraría a lo desconocido por vos. Siempre haría locuras por vos.

Vamos a tener muchas aventuras en muchos viajes futuros, y también en nuestro día a día. Porque convivir con vos fue una genialidad, fue hermoso.

Tuvimos ciertas peleas, como cualquier persona que convive todos los días con alguien, ¿no? Pero la verdad es que te quiero conmigo para toda la vida.

Me despierto cada madrugada sintiéndome solo y separado de mi felicidad. Cambiaría todo el juego con tal de poder abrazarte unos minutos más.

Voy a esforzarme en todo, porque sé que al final del juego me va a estar esperando mi princesa (como en Mario Bros jaja).

No importan los obstáculos, solo importa nuestro amor. Y cómo al final del día todo se soluciona, nos acostamos, nos abrazamos, vemos Lucho y nos dormimos.

Te amo muchísimo, no lo dudes jamás.

Tu novio va a pelear por su princesa.

Espero que lo esperes...

lovu 💛`

  return (
    <motion.section
      className="min-h-screen flex items-center justify-center py-20 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="relative max-w-2xl w-full"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Glowing border effect */}
        <div 
          className="absolute -inset-1 rounded-lg opacity-50 blur-sm"
          style={{
            background: "linear-gradient(135deg, rgba(255,215,0,0.5), rgba(255,180,100,0.3), rgba(255,215,0,0.5))",
          }}
        />
        
        {/* Parchment card */}
        <div 
          className="relative rounded-lg p-8 md:p-12 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #F5E6D3 0%, #E8D4B8 50%, #DCC7A9 100%)",
            boxShadow: "0 0 30px rgba(255,200,100,0.3), inset 0 0 60px rgba(139,69,19,0.1)",
          }}
        >
          {/* Sparkles overlay */}
          <Sparkles count={10} />
          
          {/* Paper texture overlay */}
          <div 
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
          
          {/* Decorative corner elements */}
          <div className="absolute top-4 left-4 w-12 h-12 opacity-40">
            <svg viewBox="0 0 50 50" fill="#8B4513">
              <path d="M0 0 Q 25 5 50 0 Q 45 25 50 50 Q 25 45 0 50 Q 5 25 0 0" opacity="0.3" />
              <circle cx="25" cy="25" r="3" />
            </svg>
          </div>
          <div className="absolute top-4 right-4 w-12 h-12 opacity-40 rotate-90">
            <svg viewBox="0 0 50 50" fill="#8B4513">
              <path d="M0 0 Q 25 5 50 0 Q 45 25 50 50 Q 25 45 0 50 Q 5 25 0 0" opacity="0.3" />
              <circle cx="25" cy="25" r="3" />
            </svg>
          </div>
          <div className="absolute bottom-4 left-4 w-12 h-12 opacity-40 -rotate-90">
            <svg viewBox="0 0 50 50" fill="#8B4513">
              <path d="M0 0 Q 25 5 50 0 Q 45 25 50 50 Q 25 45 0 50 Q 5 25 0 0" opacity="0.3" />
              <circle cx="25" cy="25" r="3" />
            </svg>
          </div>
          <div className="absolute bottom-4 right-4 w-12 h-12 opacity-40 rotate-180">
            <svg viewBox="0 0 50 50" fill="#8B4513">
              <path d="M0 0 Q 25 5 50 0 Q 45 25 50 50 Q 25 45 0 50 Q 5 25 0 0" opacity="0.3" />
              <circle cx="25" cy="25" r="3" />
            </svg>
          </div>
          
          {/* Letter content */}
          <div className="relative z-10">
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-center mb-8"
              style={{ color: "#5D4E37" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Mi Carta de Amor
            </motion.h2>
            
            <motion.div
              className="text-lg md:text-xl leading-relaxed whitespace-pre-line"
              style={{ color: "#4A3C2A" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              {letterText}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
