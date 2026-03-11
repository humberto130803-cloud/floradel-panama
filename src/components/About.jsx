import { motion } from 'framer-motion'

// Verified working Unsplash photo
const ABOUT_IMG = 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=900&q=80'

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-pink-200 aspect-[4/5]">
              <img
                src={ABOUT_IMG}
                alt="Arreglos florales Floradel Panamá"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8B1A3C]/50 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-pink-100"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E8336D]" style={{ fontFamily: 'Bodoni Moda, serif' }}>4.8</div>
                <div className="text-yellow-400 text-lg">★★★★★</div>
                <div className="text-xs text-gray-500 mt-1">Google Reviews</div>
              </div>
            </motion.div>
            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-[#E8336D]/10 rounded-full" />
            <div className="absolute top-10 -left-3 w-8 h-8 bg-[#C9A84C]/30 rounded-full" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-block bg-[#E8336D]/10 text-[#E8336D] text-sm font-semibold px-4 py-2 rounded-full mb-6">
              🌸 Nuestra historia
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#8B1A3C] leading-tight mb-6"
              style={{ fontFamily: 'Bodoni Moda, serif' }}
            >
              No solo flores —<br />
              <span className="italic text-[#E8336D]">una experiencia</span>
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                En <strong className="text-[#8B1A3C]">Floradel Panamá</strong>, creemos que cada flor cuenta una historia.
                Nuestros arreglos no son solo ramos — son momentos cuidadosamente diseñados para emocionar
                a quien más amas.
              </p>
              <p>
                Nos especializamos en presentaciones <strong className="text-[#E8336D]">elegantes en caja</strong>,
                seleccionando solo las rosas más frescas y añadiendo detalles especiales como
                chocolates y obsequios sorpresa que hacen cada entrega verdaderamente memorable.
              </p>
              <p>
                Desde aniversarios hasta cumpleaños, San Valentín o simplemente un "te pienso" —
                <strong className="text-[#8B1A3C]"> Floradel está aquí para hacer ese momento perfecto.</strong>
              </p>
            </div>

            {/* Features list */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: '🌹', text: 'Rosas de primera calidad' },
                { icon: '📦', text: 'Presentación premium en caja' },
                { icon: '🍫', text: 'Combos con chocolates' },
                { icon: '✨', text: 'Detalles sorpresa incluidos' },
              ].map((feat) => (
                <div key={feat.text} className="flex items-center gap-3">
                  <span className="text-xl">{feat.icon}</span>
                  <span className="text-sm text-gray-700 font-medium">{feat.text}</span>
                </div>
              ))}
            </div>

            <a
              href="#servicios"
              className="inline-flex items-center gap-2 mt-10 text-[#E8336D] font-semibold hover:text-[#8B1A3C] transition-colors group"
            >
              <span>Ver todos nuestros servicios</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
