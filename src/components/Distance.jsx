import { motion } from 'framer-motion'
import { FaLocationDot, FaHeart } from 'react-icons/fa6'

function Distance() {
  return (
    <div className="distance-block">
      <div className="section-copy">
        <p className="eyebrow">Capítulo 03</p>
        <h2>Distancia</h2>
        <p></p>
      </div>

      <div className="distance-card">
        <div className="distance-card__place">
          <FaLocationDot />
          <div>
            <strong>Monterrey</strong>
            <span>Donde todo empezó.</span>
          </div>
        </div>

        <div className="distance-card__line" aria-hidden="true">
          <motion.span
            className="distance-card__line-fill"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
          <span className="distance-card__line-heart">
            <FaHeart />
          </span>
        </div>

        <div className="distance-card__place distance-card__place--right">
          <FaLocationDot />
          <div>
            <strong>Ver - Gto</strong>
            <span>Aunque estemos lejos, mi corazón siempre está contigo.</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Distance }