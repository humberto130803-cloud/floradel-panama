import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

// Verified working Unsplash bg
const REVIEWS_BG = 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=1920&q=80'

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-[#C9A84C] text-xl">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${REVIEWS_BG})` }}
      />
      <div className="absolute inset-0 bg-[#FAF7F2]/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#C9A84C]/15 text-[#8B6020] text-sm font-semibold px-4 py-2 rounded-full mb-6">
            ⭐ Lo que dicen nuestros clientes
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#8B1A3C] leading-tight mb-4"
            style={{ fontFamily: 'Bodoni Moda, serif' }}
          >
            Ellos ya lo{' '}
            <span className="italic text-[#E8336D]">vivieron</span>
          </h2>
          <div className="flex items-center justify-center gap-3 text-[#C9A84C]">
            <div className="flex text-2xl">★★★★★</div>
            <span className="text-3xl font-bold text-[#8B1A3C]" style={{ fontFamily: 'Bodoni Moda, serif' }}>
              4.8
            </span>
            <span className="text-gray-500 text-sm">/5 en Google</span>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`bg-white rounded-3xl p-8 shadow-lg shadow-pink-100 border border-pink-50 hover:shadow-xl hover:shadow-pink-200 transition-all duration-300 hover:-translate-y-1 ${
                i === 1 ? 'md:-translate-y-4' : ''
              }`}
            >
              {/* Quote mark */}
              <div
                className="text-6xl text-[#E8336D]/20 leading-none mb-4"
                style={{ fontFamily: 'Bodoni Moda, serif' }}
              >
                "
              </div>

              <StarRating count={review.rating} />

              <p className="text-gray-700 text-sm leading-relaxed mt-4 mb-6 italic">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8336D] to-[#8B1A3C] flex items-center justify-center text-white font-bold text-sm">
                  {review.initial}
                </div>
                <div>
                  <div className="font-semibold text-[#8B1A3C] text-sm">{review.name}</div>
                  <div className="text-xs text-gray-400 flex items-center gap-1">
                    <span>Google</span>
                    <span className="text-green-500">✓</span>
                    <span>Verificado</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
