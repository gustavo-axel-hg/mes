import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Confetti from 'react-confetti'
import {
  FaHeart,
  FaPause,
  FaPlay,
} from 'react-icons/fa6'
import { Counter } from './components/Counter.jsx'
import { Distance } from './components/Distance.jsx'
import { FloatingHearts } from './components/FloatingHearts.jsx'
import { Gallery } from './components/Gallery.jsx'
import { Hero } from './components/Hero.jsx'
import { LetterModal } from './components/LetterModal.jsx'
import { MusicPlayer } from './components/MusicPlayer.jsx'
import { Navbar } from './components/Navbar.jsx'
import { Reasons } from './components/Reasons.jsx'
import { Ending } from './components/Ending.jsx'
import { letters } from './data/letters.js'
import { photos } from './data/photos.js'
import { reasons } from './data/reasons.js'
import './App.css'

const relationshipStart = new Date(2026, 5, 15, 11, 40, 0)

const chapters = [
  { id: 'letter', label: 'Carta' },
  { id: 'gallery', label: 'Galería' },
  { id: 'distance', label: 'Mapa' },
  { id: 'counter', label: 'Contador' },
  { id: 'letters', label: 'Cartas' },
  { id: 'reasons', label: 'Razones' },
  { id: 'ending', label: 'Final' },
]

function App() {
  const [started, setStarted] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [activeLetter, setActiveLetter] = useState(null)
  const [heartClicks, setHeartClicks] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const confettiTimerRef = useRef(null)
  const storyRef = useRef(null)
  const sectionRefs = useRef({})

  const heroStats = useMemo(
    () => [
      { label: 'Un mes de recuerdos', value: '01' },
      { label: 'Una historia que sigue', value: '∞' },
    ],
    [],
  )

  useEffect(() => {
    document.body.style.overflow = started ? 'auto' : 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [started])

  useEffect(() => {
    if (!started) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      storyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 700)

    return () => window.clearTimeout(timer)
  }, [started])

  const jumpTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const triggerSecretCount = () => {
    setHeartClicks((value) => {
      const nextValue = value + 1

      if (nextValue === 10) {
        setShowConfetti(true)
        if (confettiTimerRef.current) {
          window.clearTimeout(confettiTimerRef.current)
        }

        confettiTimerRef.current = window.setTimeout(() => {
          setShowConfetti(false)
          setHeartClicks(0)
          confettiTimerRef.current = null
        }, 5200)
      }

      return nextValue
    })
  }

  const handleEnter = () => {
    setStarted(true)
    setMusicPlaying(true)
  }

  return (
    <div className="experience-shell">
      <FloatingHearts active={started} />
      {showConfetti ? (
        <Confetti
          className="confetti-layer"
          recycle={false}
          numberOfPieces={160}
          gravity={0.16}
        />
      ) : null}

      <Navbar
        chapters={chapters}
        onNavigate={jumpTo}
        musicPlaying={musicPlaying}
      />

      <AnimatePresence>
        {!started ? (
          <Hero
            key="hero"
            onEnter={handleEnter}
            heartClicks={heartClicks}
              onHeartClick={triggerSecretCount}
            heroStats={heroStats}
          />
        ) : null}
      </AnimatePresence>

      <main
        ref={storyRef}
        className={`story-flow ${started ? 'story-flow--open' : 'story-flow--locked'}`}
      >
        <section
          className="story-section"
          id="letter"
          ref={(node) => {
            sectionRefs.current.letter = node
          }}
        >
          <div className="section-copy">
            <p className="eyebrow">Capítulo 01</p>
            <h2>Carta de bienvenida</h2>
            <p>
              Una carta que se abre despacio, como si cada línea necesitara aire
              para llegar a ti.
            </p>
          </div>
          <motion.div
            className="letter-shell"
            initial={{ opacity: 0, y: 28, filter: 'blur(14px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              className="envelope"
              initial={{ rotateX: 18, rotateZ: -2 }}
              whileInView={{ rotateX: 0, rotateZ: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <div className="envelope-flap" />
              <div className="letter-paper">
                <span className="section-icon">💌</span>
                {letters.welcome.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section
          className="story-section"
          id="gallery"
          ref={(node) => {
            sectionRefs.current.gallery = node
          }}
        >
          <Gallery photos={photos} />
        </section>

        <section
          className="story-section"
          id="distance"
          ref={(node) => {
            sectionRefs.current.distance = node
          }}
        >
          <Distance />
        </section>

        <section
          className="story-section"
          id="counter"
          ref={(node) => {
            sectionRefs.current.counter = node
          }}
        >
          <Counter startDate={relationshipStart} />
        </section>

        <section
          className="story-section"
          id="letters"
          ref={(node) => {
            sectionRefs.current.letters = node
          }}
        >
          <div className="section-copy">
            <p className="eyebrow">Capítulo 05</p>
            <h2>Cartas especiales</h2>
            <p>
              Tres ventanas, tres estados de ánimo y un solo corazón diciendo lo
              mismo de formas distintas.
            </p>
          </div>
          <div className="letters-grid">
            {letters.special.map((letter) => (
              <motion.button
                key={letter.id}
                type="button"
                className="letter-option"
                onClick={() => setActiveLetter(letter)}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="letter-option__emoji">{letter.emoji}</span>
                <span className="letter-option__title">{letter.title}</span>
                <span className="letter-option__text">{letter.preview}</span>
              </motion.button>
            ))}
          </div>
        </section>

        <section
          className="story-section"
          id="reasons"
          ref={(node) => {
            sectionRefs.current.reasons = node
          }}
        >
          <Reasons reasons={reasons} />
        </section>

        <section
          className="story-section story-section--ending"
          id="ending"
          ref={(node) => {
            sectionRefs.current.ending = node
          }}
        >
          <Ending onRestart={() => jumpTo('letter')} />
        </section>
      </main>

      <MusicPlayer
        isPlaying={musicPlaying}
        onToggle={setMusicPlaying}
        title="Nuestra canción"
      />

      <AnimatePresence>
        {heartClicks >= 10 ? (
          <motion.div
            className="easter-egg"
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
          >
            <div className="easter-egg__card">
              <span className="easter-egg__emoji">🥹</span>
              <h3>Sabía que ibas a encontrar esto.</h3>
              <p>Te amo muchísimo.</p>
              <button type="button" onClick={() => setHeartClicks(0)}>
                Cerrar
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <LetterModal letter={activeLetter} onClose={() => setActiveLetter(null)} />

      <div className="story-progress">
        <button
          type="button"
          className="story-progress__chip"
          onClick={triggerSecretCount}
        >
          <FaHeart />
         
        </button>
        <button
          type="button"
          className="story-progress__chip"
          onClick={() => setMusicPlaying((value) => !value)}
        >
          {musicPlaying ? <FaPause /> : <FaPlay />}
          <span>{musicPlaying ? 'Playing...' : 'Play'}</span>
        </button>
      </div>
    </div>
  )
}

export default App
