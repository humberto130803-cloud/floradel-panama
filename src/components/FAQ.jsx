import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-pink-50"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <span className="font-semibold text-[#8B1A3C] pr-4 group-hover:text-[#E8336D] transition-colors">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#E8336D] text-2xl flex-shrink-0"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-pink-50 pt-4">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-[#FAF7F2]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-block bg-[#E8336D]/10 text-[#E8336D] text-sm font-semibold px-4 py-2 rounded-full mb-6">
            ❓ Preguntas frecuentes
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#8B1A3C] leading-tight mb-4"
            style={{ fontFamily: 'Bodoni Moda, serif' }}
          >
            Todo lo que necesitas{' '}
            <span className="italic text-[#E8336D]">saber</span>
          </h2>
          <p className="text-gray-600 text-lg">
            ¿Tienes dudas? Aquí respondemos las más comunes.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="space-y-4">
          {siteConfig.faqs.map((faq, i) => (
            <FAQItem key={faq.question} faq={faq} index={i} />
          ))}
        </div>

        {/* More questions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 mb-4">¿Tienes otra pregunta? ¡Estamos aquí para ayudarte!</p>
          <a
            href="https://wa.me/50765429573?text=%C2%A1Hola!%20Tengo%20una%20pregunta%20sobre%20sus%20arreglos%20florales%20%F0%9F%8C%B9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#E8336D] font-semibold hover:text-[#8B1A3C] transition-colors"
          >
            <span>Escríbenos por WhatsApp</span>
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
