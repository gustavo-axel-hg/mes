import { useMemo } from 'react'

const symbols = ['♥', '✦', '❀', '♡']

function FloatingHearts({ active }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        left: `${(index * 7 + 9) % 100}%`,
        top: `${(index * 11 + 13) % 100}%`,
        size: 12 + ((index * 3) % 16),
        delay: -(index * 1.6),
        duration: 18 + ((index * 5) % 20),
        symbol: symbols[index % symbols.length],
      })),
    [],
  )

  return (
    <div className={`floating-hearts ${active ? 'floating-hearts--active' : ''}`} aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="floating-hearts__particle"
          style={{
            '--left': particle.left,
            '--top': particle.top,
            '--size': `${particle.size}px`,
            '--delay': `${particle.delay}s`,
            '--duration': `${particle.duration}s`,
          }}
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  )
}

export { FloatingHearts }