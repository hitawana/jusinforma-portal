'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.css'

const LINKS = [
  { label: 'Início',  href: '#inicio' },
  { label: 'Sobre',   href: '#sobre' },
  { label: 'Áreas',   href: '#areas' },
  { label: 'Equipe',  href: '#equipe' },
  { label: 'Artigos', href: '#artigos' },
  { label: 'Contato', href: '#contato' },
]

const number  = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''
const waMsg   = encodeURIComponent('Olá! Gostaria de agendar uma consulta.')
const waHref  = `https://wa.me/${number}?text=${waMsg}`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = LINKS.map(l => l.href.slice(1))
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) setActive(visible[0].target.id)
      },
      { threshold: 0, rootMargin: '-15% 0px -70% 0px' }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`wrap ${styles.inner}`}>

        {/* Left: logo */}
        <Link href="/" className={styles.logo} onClick={close}>
          <span className={styles.logoName}>
            Advogas<em className={styles.amp}>&amp;</em>Cia
          </span>
          <span className={styles.logoSub}>Sociedade de Advogadas</span>
        </Link>

        {/* Center: nav */}
        <nav className={styles.nav} aria-label="Navegação principal">
          <ul>
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.link} ${active === href.slice(1) ? styles.linkActive : ''}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: actions */}
        <div className={styles.actions}>
          <span className={styles.oab}>OAB/SP 123.456</span>
          <a href={waHref} target="_blank" rel="noopener noreferrer"
            className="btn btn--gold btn--sm">
            WhatsApp
          </a>
          <button
            className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`} aria-hidden={!open}>
        <ul>
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href}
                className={`${styles.mobileLink} ${active === href.slice(1) ? styles.mobileLinkActive : ''}`}
                onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href={waHref} target="_blank" rel="noopener noreferrer"
          className="btn btn--gold" style={{ width: '100%', marginTop: '24px' }} onClick={close}>
          WhatsApp
        </a>
      </div>
    </header>
  )
}
