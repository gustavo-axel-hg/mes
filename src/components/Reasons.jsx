import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa6'

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5)
}

function Reasons({ reasons }) {
  const order = useMemo(() => shuffle(reasons), [reasons])
  const [index, setIndex] = useState(0)
  const [finished, setFinished] = useState(false)

  const currentReason = order[index]

  const nextReason = () => {
    if (finished) {
      return
    }

    if (index >= order.length - 1) {
      setFinished(true)
      return
    }

    setIndex((value) => value + 1)
  }

  return (
    <div className="reasons-block">
      <div className="section-copy">
        <p className="eyebrow">Capítulo 06</p>
        <h2>Razones por las que la amo</h2>
        <p>Algunas de las muchisismas razones, da clic para avanzar.</p>
      </div>

      <motion.button
        type="button"
        className="reason-launcher"
        onClick={nextReason}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.99 }}
      >
        <FaHeart />
        <span>{finished ? 'Ya aparecieron todas' : 'Descubre una razón'}</span>
      </motion.button>

      <motion.div
        className="reason-card"
        key={currentReason}
        initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.45 }}
      >
        <p>{currentReason}</p>
        <span>
          {Math.min(index + 1, order.length)} de {order.length}
        </span>
      </motion.div>
    </div>
  )
}

export { Reasons }