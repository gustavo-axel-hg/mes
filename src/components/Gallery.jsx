import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { Navigation, Pagination, EffectCoverflow, A11y } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

function Gallery({ photos }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="gallery-block">
      <div className="section-copy">
        <p className="eyebrow">Capítulo 02</p>
        <h2>Galería</h2>
        <p>Un carrusel pensado como álbum: una foto, una emoción y un recuerdo.</p>
      </div>

      <div className="gallery-shell">
        <button type="button" className="gallery-shell__nav gallery-shell__nav--prev">
          <FaChevronLeft />
        </button>
        <button type="button" className="gallery-shell__nav gallery-shell__nav--next">
          <FaChevronRight />
        </button>

        <Swiper
          modules={[Navigation, Pagination, EffectCoverflow, A11y]}
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          loop
          grabCursor
          spaceBetween={24}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: '.gallery-shell__nav--next',
            prevEl: '.gallery-shell__nav--prev',
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 140,
            modifier: 1.2,
            slideShadows: false,
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="gallery-swiper"
        >
          {photos.map((photo) => (
            <SwiperSlide key={photo.id} className="gallery-slide">
              <motion.article
                className="photo-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
              >
                <img src={photo.image} alt={photo.alt} style={{ objectPosition: photo.focus }} />
                <div className="photo-card__overlay">
                  <span>{photo.title}</span>
                  <p>{photo.description}</p>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <p className="gallery-caption">“{photos[activeIndex]?.caption}”</p>
    </div>
  )
}

export { Gallery }