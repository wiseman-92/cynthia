import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

const photoAlbumUrl = 'https://drive.google.com/drive/folders/1FveDa3xfkgkC24PVEVULWO90DcCwwsjE?usp=drive_link'
const astonishAudioUrl = 'https://drive.google.com/drive/folders/1FveDa3xfkgkC24PVEVULWO90DcCwwsjE?usp=drive_link'

const familyWishes = [
  {
    name: 'Dad',
    role: 'A guiding light',
    message: 'May every door open for you, every dream find courage, and every season remind you how deeply loved you are. Long live Chebet Chero 😂'
  },
  {
    name: 'Mum',
    role: 'A heart of gold',
    message: 'My darling Cynthia, may this new year wrap you in peace, fill your home with joy, and bless every step you take.Live long baby girl 🥰'
  },
  {
    name: 'Washington',
    role: 'Brother',
    message: 'Keep shining, keep growing, and keep becoming all you are meant to be. You make our family proud. Big up, Long live & have it a blast. Peace ✌️'
  },
  {
    name: 'Natasha',
    role: 'Sister',
    message: 'To a sister whose warmth is unforgettable: may your 22nd year bring laughter, love, and stories worth keeping. Ishi kwingi kipenzi changu 😘'
  },
  {
    name: 'Branton',
    role: 'Brother',
    message: 'Here is to your next chapter, filled with bold choices, beautiful moments, and victories that surprise you. Long live OTF WHAM Girlie 🥳'
  },
  {
    name: 'Hannington',
    role: 'Brother',
    message: 'May happiness follow you closely and success meet you at every turn. Celebrate big today, Cynthia! I will forever be your baby boy 😅'
  },
]

function celebrate() {
  const colors = ['#e4d4f8', '#9b75cd', '#fff8ee', '#d4b46f', '#6d4b9b']
  confetti({ particleCount: 160, spread: 100, origin: { y: 0.58 }, colors })
  confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors })
  confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors })
}

function CandleScene({ onEnter }) {
  const [candlesLit, setCandlesLit] = useState(true)
  const [musicOn, setMusicOn] = useState(false)
  const [musicError, setMusicError] = useState('')
  const [musicWarning, setMusicWarning] = useState('')
  const [lyricIndex, setLyricIndex] = useState(0)
  const audioRef = useRef(null)

  const lyrics = [
    { time: 0, text: 'Happy birthday to you' },
    { time: 12, text: 'Happy birthday to you' },
    { time: 25, text: 'Happy birthday, dear Cynthia' },
    { time: 38, text: 'Happy birthday to you' },
  ]

  useEffect(() => {
    celebrate()
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.72
    audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false))
    return () => audio.pause()
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }

    try {
      await audio.play()
      setMusicError('')
    } catch {
      setMusicError('The birthday song could not be played. Tap the music button to try again.')
    }
  }

  const updateLyrics = () => {
    const time = audioRef.current?.currentTime ?? 0
    let nextIndex = 0
    lyrics.forEach((line, index) => {
      if (time >= line.time) nextIndex = index
    })
    setLyricIndex(nextIndex)
  }

  const checkSongDuration = () => {
    const duration = audioRef.current?.duration
    const finalLyricTime = lyrics[lyrics.length - 1].time
    if (duration && Number.isFinite(duration) && duration < finalLyricTime) {
      setMusicWarning('The song file is too short to reach the final lyric. Please use the complete song.')
    }
  }

  const blowCandles = () => {
    if (!candlesLit) return
    if (!musicOn) toggleMusic()
    setCandlesLit(false)
    celebrate()
  }

  return (
    <main className="candle-scene">
      <header className="scene-header">
        <button type="button" className="scene-brand" aria-label="Cynthia birthday">
          <span>C</span>
          <strong>Cynthia</strong>
        </button>
        <p>22 · A celebration of life</p>
      </header>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}optimized/birthday-song.mp3`}
        preload="auto"
        autoPlay
        onLoadedMetadata={checkSongDuration}
        onTimeUpdate={updateLyrics}
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
        onEnded={() => setMusicOn(false)}
        onError={() => setMusicError('The birthday song could not be loaded. Please try again.')}
      />
      <div className="scene-noise" aria-hidden="true" />
      <div className="floating-decorations" aria-hidden="true">
        <span className="floating-sparkle sparkle-one">✦</span>
        <span className="floating-sparkle sparkle-two">✦</span>
        <span className="floating-sparkle sparkle-three">✦</span>
        <span className="floating-leaf leaf-one" />
        <span className="floating-leaf leaf-two" />
      </div>

      <section className="candle-content" aria-label="Birthday candle ceremony">
        <p className="scene-kicker">A birthday wish for</p>
        <h1>Cynthia</h1>
        <p className="scene-subtitle" aria-live="polite" key={lyricIndex}>{lyrics[lyricIndex].text}</p>

        <div className={`real-cake ${candlesLit ? 'candles-lit' : 'candles-out'}`} aria-label={candlesLit ? 'Birthday cake with lit candles' : 'Birthday cake with candles blown out'}>
          <img src={`${import.meta.env.BASE_URL}optimized/birthday-cake.webp`} alt="A celebration cake" />
          <div className="cake-age">22</div>
          <div className="candle-row" aria-hidden="true">
            {[0, 1, 2].map((candle) => (
              <span className="live-candle" key={candle}>
                {candlesLit && <i />}
              </span>
            ))}
          </div>
        </div>

        {candlesLit ? (
          <button type="button" className="blow-button" onClick={blowCandles}>
            <span aria-hidden="true">♬</span>
            Blow out the candles
          </button>
        ) : (
          <button type="button" className="continue-button" onClick={onEnter}>
            Continue to Cynthia’s celebration
            <span aria-hidden="true">→</span>
          </button>
        )}
        <button type="button" className="music-button" onClick={toggleMusic} aria-pressed={musicOn}>
          {musicOn ? 'Pause birthday music' : 'Tap to enable birthday music'}
        </button>
        {(musicError || musicWarning) && <p className="music-error" role="status">{musicError || musicWarning}</p>}
        <p className="music-credit">
          “Happy Birthday to You Birthday Song” · Serge Quadrado · <a href="https://jamendo.com" target="_blank" rel="noreferrer">Source</a> · <a href="https://creativecommons.org" target="_blank" rel="noreferrer">CC BY 3.0</a>
        </p>
      </section>
      <footer className="scene-footer">
        <span>Made with love</span>
        <span>Birgen Family</span>
      </footer>
    </main>
  )
}

function Header({ onNavigateHome }) {
  return (
    <header className="site-header">
      <button type="button" className="brand-mark" onClick={onNavigateHome} aria-label="Go to Cynthia's celebration">
        <span>C</span>
        <strong>Cynthia</strong>
      </button>
      <nav aria-label="Primary navigation">
        <button type="button" onClick={onNavigateHome}>Celebration</button>
        <a href="#family">Family</a>
        <a href="#about">Her story</a>
        <a href="#music">Audio</a>
        <a className="nav-album" href={photoAlbumUrl} target="_blank" rel="noreferrer">Photo Album</a>
      </nav>
    </header>
  )
}

function MusicFeature() {
  return (
    <section className="music-feature" id="music" aria-labelledby="music-feature-title">
      <div className="music-sparkles" aria-hidden="true">
        <span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span>
      </div>
      <div className="music-feature-copy">
        <p className="kicker">A birthday dedication</p>
        <h2 id="music-feature-title">ASTONISHING<br />ENCOUNTER</h2>
        <p>An astonishing encounter from back in the days. Grab some Popcorn 😂. Hope you are ready for this</p>
        <div className="music-dedication"><span>01</span><span>A birthday dedication</span></div>
      </div>

      <div className="astonish-card">
        <div className="astonish-art" aria-hidden="true">
          <div className="sound-wave">
            {Array.from({ length: 24 }, (_, index) => <i key={index} />)}
          </div>
          <span>♡</span>
        </div>
        <div className="astonish-details">
          <p>For your special day</p>
          <h3>Astonish</h3>
          <span>Open your family audio message</span>
        </div>
        <a className="astonish-play" href={astonishAudioUrl} target="_blank" rel="noreferrer" aria-label="Open Astonish audio in Google Drive">
          ↗
        </a>
        <a className="astonish-drive-link" href={astonishAudioUrl} target="_blank" rel="noreferrer">
          Listen in Google Drive <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}

function CelebrationPage({ onNavigateHome }) {
  return (
    <main className="celebration-page">
      <Header onNavigateHome={onNavigateHome} />

      <section className="birthday-hero" id="top">
        <div className="hero-photo">
          <img src={`${import.meta.env.BASE_URL}optimized/171.webp`} alt="Cynthia celebrating" fetchPriority="high" />
        </div>
        <div className="birthday-hero-copy">
          <p className="kicker">The 22nd birthday edition</p>
          <h1>Today belongs<br />to <em>Cynthia.</em></h1>
          <p className="hero-description">
            Graceful in spirit, radiant in presence, and unforgettable in every way.
          </p>
          <a className="text-link" href="#family">Meet the people celebrating you <span>↓</span></a>
        </div>
      </section>

      <section className="family-section" id="family">
        <div className="section-heading">
          <p>Letters from the family</p>
          <h2>A little love from<br />your whole world.</h2>
        </div>
        <div className="family-grid">
          {familyWishes.map((person, index) => (
            <article className="wish-card" key={person.name}>
              <div className="wish-card-image">
                <span className="wish-initial" aria-hidden="true">{person.name.charAt(0)}</span>
                <span className="wish-number">0{index + 1}</span>
              </div>
              <div className="wish-card-copy">
                <p className="wish-role">{person.role}</p>
                <h3>{person.name}</h3>
                <p>{person.message}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-photo">
          <img src={`${import.meta.env.BASE_URL}optimized/172.webp`} alt="Cynthia" loading="lazy" />
        </div>
        <div className="about-copy">
          <p className="kicker">The birthday girl</p>
          <h2>A beautiful soul,<br />in her own light.</h2>
          <p>
            Cynthia brings warmth wherever she goes. She is thoughtful, resilient,
            endlessly loving, and full of quiet brilliance. At 22, may she walk boldly
            toward every opportunity and remain surrounded by the love she gives so freely.
          </p>
          <div className="about-stats">
            <div><strong>22</strong><span>Wonderful years</span></div>
            <div><strong>∞</strong><span>Reasons to smile</span></div>
            <div><strong>1</strong><span>Unforgettable you</span></div>
          </div>
        </div>
      </section>

      <section className="album-entry">
        <div className="album-entry-copy">
          <p>Open the collection</p>
          <h2>The Cynthia<br />memory album</h2>
          <a className="album-open-link" href={photoAlbumUrl} target="_blank" rel="noreferrer" aria-label="Open Photo Album">
            Photo Album <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <MusicFeature />
      <Footer onNavigateHome={onNavigateHome} />
    </main>
  )
}

function Footer({ onNavigateHome }) {
  return (
    <footer className="site-footer">
      <button type="button" onClick={onNavigateHome} className="footer-monogram" aria-label="Back to top">C</button>
      <div>
        <p>With love, from the</p>
        <strong>Birgen Family</strong>
      </div>
      <p className="footer-wish">Happy Birthday, Cynthia ♡</p>
    </footer>
  )
}
function App() {
  const [entered, setEntered] = useState(false)
  if (!entered) {
    return <CandleScene onEnter={() => setEntered(true)} />
  }
  return <CelebrationPage onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
}
export default App