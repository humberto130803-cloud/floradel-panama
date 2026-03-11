import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

// Verified working Unsplash photos
const HERO_BG = 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1920&q=80'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B1A3C]/85 via-[#E8336D]/60 to-[#5C0E27]/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* Decorative petals */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl md:text-5xl select-none pointer-events-none"
          style={{
            top: `${10 + i * 14}%`,
            left: `${5 + i * 15}%`,
            opacity: 0.15,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 15, -10, 0],
          }}
          transition={{
            duration: 4 + i * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        >
          🌸
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 px-5 py-2 rounded-full text-sm font-medium mb-8"
        >
          <span className="text-yellow-300">⭐</span>
          <span>4.8 estrellas · Florería premium en Panamá</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'Bodoni Moda, serif' }}
        >
          Regala una{' '}
          <span className="italic text-[#F4698B]">experiencia.</span>
          <br />
          Regala{' '}
          <span className="text-[#C9A84C]">Floradel.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Arreglos florales en caja, rosas frescas y combos con chocolates.
          Cada detalle diseñado para{' '}
          <span className="text-[#C9A84C] font-medium">sorprender y emocionar.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={`${siteConfig.business.whatsappLink}?text=${encodeURIComponent(siteConfig.business.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-[#E8336D] hover:bg-[#C0392B] text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/40"
          >
            <span>🌹</span>
            <span>¡Pide tu arreglo ahora!</span>
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/40 text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-200"
          >
            <span>Ver servicios</span>
            <span>↓</span>
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { value: '4.8★', label: 'Calificación' },
            { value: '100%', label: 'Frescura' },
            { value: '24h', label: 'Disponible' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-[#C9A84C]" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                {stat.value}
              </div>
              <div className="text-xs text-white/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
