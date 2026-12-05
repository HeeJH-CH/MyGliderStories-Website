import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BRAND, waLink } from '../data/content'
import { languageOptions, useLang } from '../lib/i18n'
import { useScrollProgress } from '../lib/hooks'
import { LangSwitch } from './LangSwitch'
import { Logo } from './Logo'
import { QuickBook } from './QuickBook'

function ScrollProgress() {
  const progress = useScrollProgress()
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

function Header({ onBook }: { onBook: () => void }) {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/services', label: t.nav.care },
    { to: '/boarding', label: t.nav.hotel },
    { to: '/pantry', label: t.nav.pantry },
    { to: '/story', label: t.nav.story },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  return (
    <>
      <ScrollProgress />
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="header__inner shell">
          <Logo onClick={() => setOpen(false)} />
          <nav className="nav-desktop" aria-label="Main">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="header__actions">
            <a
              className="header__wa"
              href={waLink('Hi MyGliderStories! I would like to ask about an appointment.')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              <span>{t.common.whatsapp}</span>
            </a>
            <div className="header__lang">
              <LangSwitch />
            </div>
            <button type="button" className="btn btn--small btn--amber" onClick={onBook}>
              {t.common.bookSlot}
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-label={open ? t.common.closeMenu : t.common.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {[{ to: '/', label: t.nav.home }, ...links, { to: '/book', label: t.nav.book }].map(
            (link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="mobile-menu__link"
                style={{ transitionDelay: `${80 + index * 45}ms` }}
                onClick={() => setOpen(false)}
              >
                <span>{link.label}</span>
                <em>0{index + 1}</em>
              </NavLink>
            ),
          )}
        </nav>
        <div className="mobile-menu__foot">
          <LangSwitch variant="full" />
          <a href={waLink('Hi MyGliderStories! I would like to book an appointment.')} target="_blank" rel="noreferrer">
            WhatsApp {BRAND.whatsappDisplay}
          </a>
          <span>{t.common.appointmentOnly}</span>
          <a href={BRAND.instagram} target="_blank" rel="noreferrer">
            {BRAND.instagramHandle}
          </a>
        </div>
      </div>
    </>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.03h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.21-8.22 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.73 2.64 4.2 3.7.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  )
}

function Footer() {
  const { t, say } = useLang()

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>{t.footer.blurb}</p>
            <div className="footer__social">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={waLink('Hi MyGliderStories! I have a question.')} target="_blank" rel="noreferrer">
                {t.common.whatsapp}
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>{t.footer.care}</h4>
            <Link to="/services">{t.footer.nailTrimming}</Link>
            <Link to="/boarding">{t.footer.hotelBoarding}</Link>
            <Link to="/pantry">{t.footer.foodSnacks}</Link>
            <Link to="/services#trade">{t.footer.trade}</Link>
          </div>

          <div className="footer__col">
            <h4>{t.footer.studio}</h4>
            <Link to="/story">{t.footer.ourStory}</Link>
            <Link to="/book">{t.footer.book}</Link>
            <Link to="/services#faq">{t.footer.questions}</Link>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer">
              {BRAND.followers} {t.footer.followers}
            </a>
          </div>

          <div className="footer__col">
            <h4>{t.footer.visit}</h4>
            <p>{BRAND.address}</p>
            <p>{say(BRAND.hours)}</p>
            <a href={`tel:+${BRAND.whatsapp}`}>{BRAND.whatsappDisplay}</a>
            <a href={BRAND.mapsUrl} target="_blank" rel="noreferrer">
              {t.common.openMaps}
            </a>
          </div>
        </div>

        <div className="footer__lang">
          <span>{t.langLabel}</span>
          <LangSwitch />
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} MyGliderStories</span>
          <span>{t.footer.rights}</span>
          <span>{t.footer.madeFor}</span>
        </div>
      </div>
      <div className="footer__wordmark" aria-hidden="true">
        GliderStories
      </div>
    </footer>
  )
}

function FloatingWhatsApp() {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      className={`float-wa ${visible ? 'is-visible' : ''}`}
      href={waLink('Hi MyGliderStories! I would like to make an appointment.')}
      target="_blank"
      rel="noreferrer"
      aria-label={t.common.chatWithUs}
    >
      <WhatsAppIcon />
      <span className="float-wa__label">{t.common.chatWithUs}</span>
    </a>
  )
}

export function Layout() {
  const { t, lang } = useLang()
  const location = useLocation()
  const [bookingOpen, setBookingOpen] = useState(false)
  const [langToast, setLangToast] = useState<{ id: number; label: string } | null>(null)
  const firstLang = useRef(true)

  useEffect(() => {
    if (firstLang.current) {
      firstLang.current = false
      return
    }
    const option = languageOptions.find((item) => item.id === lang)
    setLangToast({ id: Date.now(), label: option?.label ?? '' })
  }, [lang])

  useEffect(() => {
    if (!langToast) return
    const timer = window.setTimeout(() => setLangToast(null), 2000)
    return () => window.clearTimeout(timer)
  }, [langToast])

  useEffect(() => {
    const open = () => setBookingOpen(true)
    window.addEventListener('mg:quickbook', open)
    return () => window.removeEventListener('mg:quickbook', open)
  }, [])
  useEffect(() => {
    /* Hash routing means #trade / #faq are real anchors the browser will not
       scroll to on its own, so jump to them after the route renders. */
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 88
        window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname, location.hash])

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById('main')
          if (!main) return
          main.focus({ preventScroll: true })
          main.scrollIntoView({ block: 'start' })
        }}
      >
        {t.common.skip}
      </a>
      <Header onBook={() => setBookingOpen(true)} />
      <main id="main" key={location.pathname} className="page" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <QuickBook open={bookingOpen} onClose={() => setBookingOpen(false)} />
      {langToast && (
        <>
          <div key={`wash-${langToast.id}`} className="lang-wash" aria-hidden="true" />
          <div key={langToast.id} className="lang-toast" role="status">
            <span className="lang-toast__mark" aria-hidden="true" />
            {langToast.label}
          </div>
        </>
      )}
      <div className="grain" aria-hidden="true" />
    </div>
  )
}
