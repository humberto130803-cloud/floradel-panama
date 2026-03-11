import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#8B1A3C] py-6 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {siteConfig.trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center text-white py-2"
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xl font-bold text-[#C9A84C]" style={{ fontFamily: 'Bodoni Moda, serif' }}>
                {item.value}
              </span>
              <span className="text-xs text-white/70 mt-0.5">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
