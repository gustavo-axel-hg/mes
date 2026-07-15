import { motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaHeart } from 'react-icons/fa6'

function Ending({ onRestart }) {
  return (
    <motion.div
      className="ending-block"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7 }}
    >
      <p className="eyebrow">Capítulo final</p>
      <h2>Gracias por este primer mes.</h2>
      <p>
        Espero que esta página sea el primer recuerdo de muchos. Te amo muchísimo.
      </p>
      <p className="ending-block__note">
        Este es solo nuestro primer capítulo. Prometo ir llenando esta página con
        muchos más recuerdos mientras escribimos nuestra historia.
      </p>

      <button type="button" className="ending-block__restart" onClick={onRestart}>
        <FaArrowUpRightFromSquare />
        Volver al inicio
      </button>
      <FaHeart className="ending-block__heart" />
    </motion.div>
  )
}

export { Ending }