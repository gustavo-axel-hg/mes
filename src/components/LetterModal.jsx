import { AnimatePresence, motion } from 'framer-motion'
import { FaXmark } from 'react-icons/fa6'

function LetterModal({ letter, onClose }) {
  return (
    <AnimatePresence>
      {letter ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ y: 36, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 18, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="modal-card__close" onClick={onClose}>
              <FaXmark />
            </button>

            <span className="modal-card__emoji">{letter.emoji}</span>
            <h3>{letter.title}</h3>
            {letter.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <button type="button" className="modal-card__action" onClick={onClose}>
              Cerrar
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export { LetterModal }