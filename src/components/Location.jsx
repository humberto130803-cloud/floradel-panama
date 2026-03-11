import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#8B1A3C]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-white"
          >
            <div className="inline-block bg-white/10 text-white/80 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              📍 Encuéntranos
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: 'Bodoni Moda, serif' }}
            >
              ¿Dónde{' '}
              <span className="italic text-[#C9A84C]">estamos?</span>
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#E8336D] rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Ubicación</h3>
                  <p className="text-white/70">{siteConfig.business.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#E8336D] rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                  📱
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Teléfono / WhatsApp</h3>
                  <a
                    href={`tel:+507${siteConfig.business.phone.replace(/-/g, '')}`}
                    className="text-[#C9A84C] hover:text-white transition-colors font-medium"
                  >
                    {siteConfig.business.phone}
                  </a>
                </div>
              </div>

              {/* Note */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A84C] rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                  ℹ️
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Importante</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Operamos mediante pedidos coordinados por WhatsApp.
                    ¡Escríbenos primero para confirmar disponibilidad y coordinar tu entrega!
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`${siteConfig.business.whatsappLink}?text=${encodeURIComponent(siteConfig.business.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 bg-[#25D366] hover:bg-[#1da851] text-white font-bold px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-green-900/40"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>Escríbenos por WhatsApp</span>
            </a>
          </motion.div>

          {/* Hours table */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
          >
            <h3
              className="text-2xl font-bold text-white mb-6"
              style={{ fontFamily: 'Bodoni Moda, serif' }}
            >
              🕐 Horario de atención
            </h3>
            <div className="space-y-3">
              {siteConfig.hours.map((item) => (
                <div
                  key={item.day}
                  className={`flex justify-between items-center py-3 border-b border-white/10 last:border-0 ${
                    item.hours === '24 horas' ? 'text-[#C9A84C]' : 'text-white/80'
                  }`}
                >
                  <span className="font-medium">{item.day}</span>
                  <span
                    className={`text-sm font-semibold ${
                      item.hours === '24 horas'
                        ? 'bg-[#C9A84C]/20 text-[#C9A84C] px-3 py-1 rounded-full'
                        : 'text-white/50'
                    }`}
                  >
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#C9A84C]/10 rounded-2xl border border-[#C9A84C]/20">
              <p className="text-[#C9A84C] text-sm">
                💡 <strong>¡Consejo!</strong> Para confirmar disponibilidad en tu fecha deseada,
                escríbenos con anticipación por WhatsApp.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
