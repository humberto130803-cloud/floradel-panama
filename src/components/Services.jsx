import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

// Verified working Unsplash bg
const SECTION_BG = 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=1920&q=80'

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${SECTION_BG})` }}
      />
      <div className="absolute inset-0 bg-[#8B1A3C]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-white/10 text-white/80 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            🌺 Lo que ofrecemos
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: 'Bodoni Moda, serif' }}
          >
            Nuestros{' '}
            <span className="italic text-[#C9A84C]">servicios</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Desde arreglos elegantes en caja hasta combos con chocolates — tenemos el regalo perfecto para cada ocasión.
          </p>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-900/30 ${
                i === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              } ${i === 2 ? 'lg:row-span-1' : ''}`}
            >
              {/* Highlight badge */}
              {service.highlight && (
                <div className="absolute -top-3 left-6 bg-[#C9A84C] text-white text-xs font-bold px-4 py-1 rounded-full">
                  {service.highlight}
                </div>
              )}

              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Content */}
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ fontFamily: 'Bodoni Moda, serif' }}
              >
                {service.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">{service.description}</p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[#E8336D]/5 to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={`${siteConfig.business.whatsappLink}?text=${encodeURIComponent('¡Hola! Quiero información sobre sus arreglos florales 🌹')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#C9A84C] hover:bg-[#b8952f] text-white font-bold text-lg px-10 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-900/30"
          >
            <span>💬</span>
            <span>Consultar por WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
