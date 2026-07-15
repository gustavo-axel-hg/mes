import { motion } from 'framer-motion'
import { FaArrowRight, FaHeart } from 'react-icons/fa6'

function Hero({ onEnter, heartClicks, onHeartClick, heroStats }) {
  return (
    <motion.section
      className="hero-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(16px)', transition: { duration: 0.7 } }}
    >
      <div className="hero-screen__backdrop" />
      <div className="hero-screen__grain" />
      <motion.div
        className="hero-card"
        initial={{ y: 28, opacity: 0, filter: 'blur(16px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
      >
        <button
          type="button"
          className="hero-card__heart"
          onClick={onHeartClick}
          aria-label="Descubrir secreto"
        >
          <FaHeart />
        </button>

        <p className="eyebrow">❤️ Feliz Primer Mes</p>
        <h1>Gracias por llegar a mi vida.</h1>
        <p className="hero-card__lead">
          Quiero que esta página se sienta como abrir una caja de recuerdos: una
          historia que se descubre poco a poco.
        </p>

        <div className="hero-card__stats">
          {heroStats.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <button type="button" className="hero-card__enter" onClick={onEnter}>
          Entrar
          <FaArrowRight />
        </button>

        <motion.p
          className="hero-card__secret"
          animate={{ opacity: heartClicks > 0 ? 1 : 0.45 }}
        >
          Toca el corazón para descubrir un detalle escondido.
        </motion.p>
      </motion.div>
    </motion.section>
  )
}

export { Hero }