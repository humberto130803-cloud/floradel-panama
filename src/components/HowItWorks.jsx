import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#E8336D]/10 text-[#E8336D] text-sm font-semibold px-4 py-2 rounded-full mb-6">
            ✨ Súper fácil
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold text-[#8B1A3C] leading-tight mb-4"
            style={{ fontFamily: 'Bodoni Moda, serif' }}
          >
            ¿Cómo{' '}
            <span className="italic text-[#E8336D]">funciona?</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Pedir tus flores es tan fácil como 1, 2, 3. ¡En minutos tienes tu pedido listo!
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-20 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#E8336D] to-[#C9A84C] opacity-30" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative text-center group"
              >
                {/* Step number circle */}
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#E8336D] to-[#8B1A3C] text-white font-bold text-2xl mb-6 shadow-xl shadow-pink-200 group-hover:scale-110 transition-transform duration-300"
                  style={{ fontFamily: 'Bodoni Moda, serif' }}
                >
                  {step.number}
                  <span className="absolute -top-2 -right-2 text-2xl">{step.icon}</span>
                </div>

                {/* Content card */}
                <div className="bg-white rounded-3xl p-8 shadow-lg shadow-pink-100 hover:shadow-xl hover:shadow-pink-200 transition-shadow border border-pink-50">
                  <h3
                    className="text-xl font-bold text-[#8B1A3C] mb-3"
                    style={{ fontFamily: 'Bodoni Moda, serif' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow between steps (mobile) */}
                {i < siteConfig.steps.length - 1 && (
                  <div className="md:hidden flex justify-center mt-6 text-[#E8336D] text-2xl">
                    ↓
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className="text-gray-500 mb-6 text-lg">
            ¿Listo para sorprender? ¡Es más fácil de lo que piensas! 🌹
          </p>
          <a
            href="https://wa.me/50765429573?text=%C2%A1Hola!%20Quiero%20hacer%20un%20pedido%20de%20flores%20%F0%9F%8C%B9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E8336D] hover:bg-[#C0392B] text-white font-bold text-lg px-10 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-pink-300"
          >
            <span>🌹</span>
            <span>¡Comenzar mi pedido!</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
