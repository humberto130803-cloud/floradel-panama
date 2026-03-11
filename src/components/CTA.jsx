import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

// Verified working Unsplash bg
const CTA_BG = 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=1920&q=80'

export default function CTA() {
  return (
    <section
      className="relative py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${CTA_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#5C0E27]/90 via-[#8B1A3C]/85 to-[#E8336D]/80" />

      {/* Floating decorations */}
      {['🌹', '🌸', '💐', '✨', '🎁', '🌺'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl md:text-4xl select-none pointer-events-none opacity-20"
          style={{
            top: `${15 + (i % 3) * 30}%`,
            left: `${5 + i * 15}%`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 px-5 py-2 rounded-full text-sm font-medium mb-8">
            <span>🌹</span>
            <span>¡El momento perfecto es ahora!</span>
          </div>

          <h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ fontFamily: 'Bodoni Moda, serif' }}
          >
            ¿A quién quieres
            <br />
            <span className="italic text-[#C9A84C]">sorprender hoy?</span>
          </h2>

          <p className="text-white/80 text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            No esperes una ocasión especial — crea el momento.
            Un arreglo Floradel es la excusa perfecta para decir{' '}
            <span className="italic text-[#F4698B]">"te quiero"</span>.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a
              href={`${siteConfig.business.whatsappLink}?text=${encodeURIComponent(siteConfig.business.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 bg-white text-[#8B1A3C] font-bold text-xl px-10 py-5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-white/20"
            >
              <svg className="w-6 h-6 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>¡Pide tu arreglo ahora!</span>
            </a>

            <a
              href={`tel:+507${siteConfig.business.phone.replace(/-/g, '')}`}
              className="inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white/50 hover:border-white text-white font-semibold text-xl px-10 py-5 rounded-full transition-all duration-200 hover:bg-white/10"
            >
              <span>📞</span>
              <span>{siteConfig.business.phone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
