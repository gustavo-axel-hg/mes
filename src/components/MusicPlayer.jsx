import { useEffect, useRef } from 'react'
import { FaPause, FaPlay, FaVolumeHigh } from 'react-icons/fa6'

function MusicPlayer({ isPlaying, onToggle, title }) {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) {
      return undefined
    }

    if (isPlaying) {
      audio.play().catch(() => {
        // Autoplay can be blocked; the user can press play again.
      })
    } else {
      audio.pause()
    }

    return undefined
  }, [isPlaying])

  return (
    <div className={`music-player ${isPlaying ? 'music-player--on' : ''}`}>
      <div>
        <span className="music-player__icon">
          <FaVolumeHigh />
        </span>
        <strong>{title}</strong>
        <p>{isPlaying ? 'Playing...' : 'Paused'}</p>
      </div>
      <button type="button" onClick={() => onToggle((value) => !value)}>
        {isPlaying ? <FaPause /> : <FaPlay />}
      </button>
      <audio
        ref={audioRef}
        src="/juanes.mp3"
        preload="auto"
        loop
      />
    </div>
  )
}

export { MusicPlayer }