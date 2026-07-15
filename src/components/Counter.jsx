import { useEffect, useState } from 'react'
import { intervalToDuration } from 'date-fns'
import { FaHeart } from 'react-icons/fa6'

function Counter({ startDate }) {
  const [now, setNow] = useState(() => new Date())
  const start = startDate ?? new Date(2026, 5, 15, 11, 40, 0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  const duration = intervalToDuration({ start, end: now })

  return (
    <div className="counter-block">
      <div className="section-copy">
        <p className="eyebrow">Capítulo 04</p>
        <h2>Contador vivo</h2>
        <p>Actualizándose cada segundo, como si el tiempo también quisiera participar.</p>
      </div>

      <div className="counter-card">
        <p className="counter-card__label">Llevamos</p>
        <FaHeart className="counter-card__heart" />
        <div className="counter-card__grid">
          <div>
            <strong>{String(duration.months ?? 0).padStart(2, '0')}</strong>
            <span>meses</span>
          </div>
          <div>
            <strong>{String(duration.days ?? 0).padStart(2, '0')}</strong>
            <span>días</span>
          </div>
          <div>
            <strong>{String(duration.hours ?? 0).padStart(2, '0')}</strong>
            <span>horas</span>
          </div>
          <div>
            <strong>{String(duration.minutes ?? 0).padStart(2, '0')}</strong>
            <span>minutos</span>
          </div>
          <div>
            <strong>{String(duration.seconds ?? 0).padStart(2, '0')}</strong>
            <span>segundos</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Counter }