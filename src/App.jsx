import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Menu, X, Sun, Moon, SlidersHorizontal, MoveUpRight } from 'lucide-react'
import { useSmoothMotion } from './useSmoothMotion'

const modes = {
  Focus: { color: '#e4efff', rgb: '212,230,255', hue: '175deg', saturation: '.25', temperature: '5000K', description: 'Clarity for your best work.', detail: 'Crisp, balanced light keeps every detail in view.' },
  Relax: { color: '#ffc782', rgb: '255,176,86', hue: '0deg', saturation: '1', temperature: '2700K', description: 'A softer pace, beautifully lit.', detail: 'A warm glow makes room for slower moments.' },
  Night: { color: '#ee8348', rgb: '240,106,43', hue: '-22deg', saturation: '1.15', temperature: '1800K', description: 'Ease into the evening.', detail: 'A gentle amber light that lets the day unwind.' },
}

const navItems = [['Home', '#top'], ['Design', '#design'], ['Features', '#features'], ['Lighting Modes', '#lighting']]

function Logo() {
  return <a className="logo" href="#top" aria-label="Lumen Studio, back to top">
    <svg className="logo-symbol" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M7 12H29L38 22L34 35" stroke="#F1EAE0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 17H28" stroke="#E5AD69" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 40C19 42.5 28 42.5 36 40" stroke="#E5AD69" strokeWidth="2" strokeLinecap="round" opacity=".85" />
    </svg>
    <span className="logo-wordmark"><span>LUMEN</span><span className="logo-light">STUDIO</span></span>
  </a>
}

function App() {
  useSmoothMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mode, setMode] = useState('Relax')
  const [brightness, setBrightness] = useState(72)
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    closeOnDesktop()
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  const reduceMotion = useReducedMotion()
  const active = modes[mode]
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }

  return <div id="top" className="site-shell">
    <header className="header">
      <div className="header-inner wrap">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}><span>{menuOpen ? 'Close' : 'Menu'}</span>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
      {menuOpen && <nav id="site-menu" className="menu-panel" aria-label="Site navigation"><div className="menu-panel-inner wrap">{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={22} strokeWidth={1.5} /></a>)}</div></nav>}
    </header>

    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
            <div className="hero-kicker"><span className="kicker-line" /> The art of illumination</div>
            <h1 id="hero-title">Light<br />Your Focus<span className="hero-period">.</span></h1>
            <p>A more considered way to light your space. Precision engineered for the moments that matter.</p>
            <a className="button button-light" href="#features">Explore Lumen <ArrowUpRight size={18} strokeWidth={1.6} /></a>
          </motion.div>
        </div>
        <div className="hero-bottom wrap"><span>Form meets feeling.</span><a href="#features" aria-label="Scroll to features">Scroll to explore <ArrowDown size={16} /></a><span>01 / 04</span></div>
      </section>

      <section id="features" className="features-section">
        <div className="wrap features-intro">
          <motion.div {...entrance}><p className="section-label">Made for the way you live</p><h2>Every detail,<br />in its right place.</h2></motion.div>
          <motion.p {...entrance} className="intro-aside">Beautifully simple to use. Thoughtfully made to change with you, from your first thought to your final page.</motion.p>
        </div>
        <div className="wrap feature-grid">
          <motion.div {...entrance} className="feature-photo"><img src="/images/lumen-detail.webp" alt="Close-up of Lumen's machined metal pivot joint and illuminated light bar" loading="lazy" /><span className="photo-caption">Precision in every connection</span></motion.div>
          <div className="feature-list">
            <motion.article {...entrance} className="feature-item"><span className="feature-num">01</span><div><h3>Moves with intention.</h3><p>Fluid, adjustable arms place light exactly where you need it. Every position feels effortless.</p></div><MoveUpRight size={20} strokeWidth={1.4} /></motion.article>
            <motion.article {...entrance} className="feature-item"><span className="feature-num">02</span><div><h3>Brightness, your way.</h3><p>Go from a gentle glow to clear, focused light with intuitive, precise control.</p></div><SlidersHorizontal size={20} strokeWidth={1.4} /></motion.article>
            <motion.article {...entrance} className="feature-item"><span className="feature-num">03</span><div><h3>Find your warmth.</h3><p>Shift seamlessly between cool clarity and inviting amber to suit the moment.</p></div><Sun size={20} strokeWidth={1.4} /></motion.article>
          </div>
        </div>
      </section>

      <section id="lighting" className="lighting-section" style={{ '--mode-color': active.color, '--mode-rgb': active.rgb, '--mode-hue': active.hue, '--mode-saturation': active.saturation, '--brightness': brightness / 100 }}>
        <div className="wrap lighting-heading"><motion.div {...entrance}><p className="section-label">An atmosphere, on demand</p><h2>Set the mood.<br />Stay in the moment.</h2></motion.div><motion.p {...entrance}>One light. Endless possibilities. Discover the setting that feels right for right now.</motion.p></div>
        <div className="wrap experience-grid">
          <motion.div {...entrance} className="experience-visual" aria-label={`${mode} lighting preview at ${brightness}% brightness`} role="img">
            <div className="experience-photo" />
            <div className="experience-tint" />
            <div className="experience-glow" />
            <div className="experience-meta"><span>LIVE LIGHTING PREVIEW</span><span>{active.temperature} / {brightness}%</span></div>
          </motion.div>
          <motion.div {...entrance} className="experience-controls">
            <div className="control-top"><span className="control-rule" /><span>Make it yours</span></div>
            <h3>{active.description}</h3><p className="control-detail">{active.detail}</p>
            <div className="mode-list" role="group" aria-label="Lighting mode">{Object.entries(modes).map(([name, item]) => <button key={name} className={`mode-button ${mode === name ? 'is-active' : ''}`} type="button" onClick={() => setMode(name)} aria-pressed={mode === name}><span className="mode-dot" style={{ backgroundColor: item.color }} /><span>{name}</span><span className="mode-temp">{item.temperature}</span></button>)}</div>
            <div className="brightness-head"><label htmlFor="brightness">Brightness</label><span>{brightness}%</span></div>
            <div className="slider-row"><Moon size={16} strokeWidth={1.5} /><input id="brightness" type="range" min="10" max="100" value={brightness} onChange={e => setBrightness(Number(e.target.value))} style={{ '--range-progress': `${(brightness - 10) / 90 * 100}%` }} /><Sun size={19} strokeWidth={1.5} /></div>
            <p className="control-footnote">Tailored to your time of day.</p>
          </motion.div>
        </div>
      </section>

      <section id="design" className="design-section">
        <div className="wrap design-layout"><motion.div {...entrance} className="design-copy"><p className="section-label">Designed to endure</p><h2>Beauty in<br />the balance.</h2><p>A study in restraint. Sculpted aluminum, considered proportions, and seamless joints come together in a lamp that feels at home anywhere.</p><div className="material-line"><span>01</span> Machined aluminum <span className="material-sep" /> <span>02</span> Satin finish</div></motion.div><motion.div {...entrance} className="design-image"><img src="/images/lumen-detail.webp" alt="Detailed view of the Lumen lamp's satin metal finish and engineered joint" loading="lazy" /></motion.div></div>
      </section>

      <section className="final-section"><div className="final-ambient" /><div className="wrap final-content"><motion.div {...entrance}><p className="section-label">A brighter point of view</p><h2>Designed for<br />Your Space<span>.</span></h2><p>Good light changes everything.</p><a className="button button-light" href="#lighting">Explore Lighting Modes <ArrowUpRight size={18} strokeWidth={1.6} /></a></motion.div></div></section>
    </main>
    <footer className="footer">
      <div className="wrap footer-top"><p>Good light changes<br />the way a room feels.</p><a href="#top">Return to the beginning <ArrowUpRight size={18} strokeWidth={1.5} /></a></div>
      <div className="footer-big" aria-hidden="true">LUMEN<span>STUDIO</span></div>
      <div className="wrap footer-meta"><span>Considered light for considered spaces.</span><form action="/api/logout" method="post"><button className="footer-signout" type="submit">Sign out</button></form><span>© {new Date().getFullYear()} Lumen Studio</span></div>
    </footer>
  </div>
}

export default App
