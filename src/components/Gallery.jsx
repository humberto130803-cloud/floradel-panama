import { motion } from 'framer-motion'

// Verified working Unsplash flower photos
const galleryPhotos = [
  {
    url: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80',
    alt: 'Flores rosas frescas',
    caption: 'Rosas frescas',
  },
  {
    url: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&q=80',
    alt: 'Arreglo floral elegante',
    caption: 'Arreglo en caja',
  },
  {
    url: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80',
    alt: 'Rosas para regalo',
    caption: 'Rosas de calidad',
  },
  {
    url: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80',
    alt: 'Flores variadas',
    caption: 'Variedad de colores',
  },
  {
    url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80',
    alt: 'Bouquet especial',
    caption: 'Bouquets especiales',
  },
  {
    url: 'https://images.unsplash.com/photo-1606041011872-596597976b25?w=600&q=80',
    alt: 'Flores premium',
    caption: 'Presentación premium',
  },
]

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#4CAF7D]/10 text-[#2E7D55] text-sm font-semibold px-4 py-2 rounded-full mb-6">
            📸 Inspiración floral
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#8B1A3C] leading-tight mb-4"
            style={{ fontFamily: 'Bodoni Moda, serif' }}
          >
            Cada arreglo, una{' '}
            <span className="italic text-[#E8336D]">obra de arte</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            La frescura y elegancia que mereces en cada detalle.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryPhotos.map((photo, i) => (
            <motion.div
              key={photo.url}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-pink-200 transition-all duration-300 ${
                i === 0 ? 'md:row-span-2' : ''
              } ${i === 3 ? 'col-span-2 md:col-span-1' : ''}`}
            >
              <div className={`${i === 0 ? 'h-80 md:h-full min-h-[400px]' : 'h-52 md:h-64'} overflow-hidden`}>
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#8B1A3C]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-semibold text-sm">{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <p className="text-gray-500 text-sm">
            ¿Quieres ver más? ¡Escríbenos y te enviamos fotos de nuestros arreglos disponibles! 🌸
          </p>
        </motion.div>
      </div>
    </section>
  )
}
