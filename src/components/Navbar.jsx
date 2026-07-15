function Navbar({ chapters, onNavigate, musicPlaying }) {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span>✦</span>
        <div>
          <strong>Nuestro primer mes</strong>
          <p>{musicPlaying ? 'La historia está sonando' : 'Historia en silencio'}</p>
        </div>
      </div>

      <nav className="navbar__chapters" aria-label="Secciones de la historia">
        {chapters.map((chapter) => (
          <button
            type="button"
            key={chapter.id}
            onClick={() => onNavigate(chapter.id)}
            className="navbar__chapter"
          >
            {chapter.label}
          </button>
        ))}
      </nav>
    </header>
  )
}

export { Navbar }