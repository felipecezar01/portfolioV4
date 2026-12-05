'use client'

import { useState, useEffect, type CSSProperties, type MouseEvent as ReactMouseEvent } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/context/LangContext'
import { flashCard } from '@/lib/flashCard'

export type Lang = 'pt' | 'en'

const PURPLE = '#bf5fff'
const COFFEE = '#d4885a'
const COFFEE_DIM = 'rgba(212,136,90,0.10)'

/* fundo dos botões: semitransparente + blur, para o cenário não aparecer nítido atrás do texto */
const CONTROL_BG = 'color-mix(in srgb, var(--bg2) 72%, transparent)'
const tint = (c: string) => `linear-gradient(${c}, ${c}), ${CONTROL_BG}`

const BLOG_SHORTCUT = {
  href: '/blog',
  title: { pt: '☕ Blog', en: '☕ Blog' },
}

// o blog não entra aqui: ele já tem o atalho da home e o caminho no canto esquerdo
const EXPLORE_LINKS = [
  {
    href: '/cultura-tech',
    icon: 'floppy',
    color: PURPLE,
    title: { pt: 'Cultura Tech', en: 'Tech Culture' },
    description: { pt: 'Sites, livros, canais e referências.', en: 'Sites, books, channels and references.' },
  },
  {
    href: '/historia-da-tecnologia',
    icon: 'tube',
    color: 'var(--gold)',
    title: { pt: 'História da Tecnologia', en: 'History of Technology' },
    description: { pt: 'Linha do tempo, nomes e marcos.', en: 'Timeline, names and milestones.' },
  },
  {
    href: '/ai-arena',
    icon: 'podium',
    color: 'var(--green)',
    title: { pt: 'AI Arena', en: 'AI Arena' },
    description: { pt: 'Benchmarks e comparativos de IA.', en: 'AI benchmarks and comparisons.' },
  },
  {
    href: '/carreira-tech',
    icon: 'compass',
    color: 'var(--blue)',
    title: { pt: 'Carreira Tech', en: 'Carreira Tech' },
    description: { pt: 'Mercado, trilhas e bastidores.', en: 'Market, paths and career notes.' },
  },
]

/* ícones das seções (desenhados para o site, traço fino na cor de cada área) */
const SECTION_ICONS: Record<string, React.ReactNode> = {
  // pena-tinteiro: escrita
  // disquete: cultura e memória da computação
  floppy: <><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3z" /><path d="M8 3v5h7V3" /><rect x="8" y="13" width="8" height="6" rx="1" /></>,
  // válvula eletrônica: os primeiros computadores
  tube: <><path d="M8 17V9a4 4 0 0 1 8 0v8z" /><path d="M7 17h10" /><path d="M9.5 20.5V17M12 20.5V17M14.5 20.5V17" /><path d="M10 13.5h4M10 10.5h4" /></>,
  // pódio: comparação entre modelos
  podium: <><path d="M3 21h18" /><path d="M9 21V10h6v11" /><path d="M3 21v-6h6M15 21v-8h6v8" /><path d="m12 3 .9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 5.1l2-.3z" /></>,
  // bússola: direção de carreira
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
}

function SectionIcon({ name }: { name: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SECTION_ICONS[name]}
    </svg>
  )
}

export default function Navbar() {
  const { lang, setLang } = useLang()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const editorialPrefixes = ['/blog', '/cultura-tech', '/historia-da-tecnologia', '/ai-arena', '/carreira-tech']
  const isEditorialArea = editorialPrefixes.some(prefix => pathname === prefix || (pathname?.startsWith(`${prefix}/`) ?? false))
  const showPortfolioLinks = !isEditorialArea
  const showBlogShortcut = !isEditorialArea
  const navLinks = {
    pt: ['Sobre', 'Projetos', 'Educação'],
    en: ['About', 'Projects', 'Education'],
  }
  const anchors = ['/#sobre', '/#projetos', '/#educacao']
  const langFlag = { pt: '🇧🇷', en: '🇺🇸' }

  const bgColor = 'color-mix(in srgb, var(--bg) 94%, transparent)'

  const isRouteActive = (href: string) => pathname === href || (pathname?.startsWith(`${href}/`) ?? false)

  const handleAnchorClick = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    const targetId = href.split('#')[1]
    if (!targetId || window.location.pathname !== '/') return
    const target = document.getElementById(targetId)
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    flashCard(target)
    if (window.location.hash !== `#${targetId}`) window.history.pushState(null, '', `/#${targetId}`)
  }

  /* ── lang button hover helpers ── */
  const langHover = {
    pt: { color: 'var(--green)', border: 'var(--green)', bg: 'var(--green-dim)', glow: '0 0 8px rgba(57,255,20,0.3)' },
    en: { color: 'var(--red)',   border: 'var(--red)',   bg: 'var(--red-dim)',   glow: '0 0 8px rgba(255,45,85,0.3)'  },
  }

  const controls = (
    <>

      {/* blog shortcut — portfolio side only */}
      {showBlogShortcut && (
        <Link href={BLOG_SHORTCUT.href} style={{
          fontSize: '12px', fontFamily: 'var(--font-mono)',
          padding: '4px 14px', borderRadius: '20px',
          border: '0.5px solid var(--border2)',
          background: CONTROL_BG,
          backdropFilter: 'blur(10px)',
          color: 'var(--text2)',
          textDecoration: 'none', transition: 'all 0.2s',
          letterSpacing: '0.04em',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = COFFEE
            e.currentTarget.style.color = COFFEE
            e.currentTarget.style.background = tint(COFFEE_DIM)
            e.currentTarget.style.boxShadow = '0 0 8px rgba(212,136,90,0.3)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border2)'
            e.currentTarget.style.color = 'var(--text2)'
            e.currentTarget.style.background = CONTROL_BG
            e.currentTarget.style.boxShadow = 'none'
          }}>
          {BLOG_SHORTCUT.title[lang]}
        </Link>
      )}

      {/* PT / EN buttons */}
      {(['pt', 'en'] as const).map(l => {
        const isActive = lang === l
        const h = langHover[l]
        return (
          <button key={l} onClick={() => setLang(l)} style={{
            fontSize: '12px', fontFamily: 'var(--font-mono)',
            padding: '4px 12px', borderRadius: '20px',
            border: `0.5px solid ${isActive ? (l === 'pt' ? 'var(--green)' : 'var(--red)') : 'var(--border2)'}`,
            background: isActive ? tint(l === 'pt' ? 'var(--green-dim)' : 'var(--red-dim)') : CONTROL_BG,
            backdropFilter: 'blur(10px)',
            color: isActive ? (l === 'pt' ? 'var(--green)' : 'var(--red)') : 'var(--text2)',
            cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: isActive ? (l === 'pt' ? '0 0 8px rgba(57,255,20,0.2)' : '0 0 8px rgba(255,45,85,0.2)') : 'none',
          }}
            onMouseEnter={e => {
              if (isActive) return
              const el = e.currentTarget as HTMLButtonElement
              el.style.borderColor = h.border
              el.style.color = h.color
              el.style.background = tint(h.bg)
              el.style.boxShadow = h.glow
            }}
            onMouseLeave={e => {
              if (isActive) return
              const el = e.currentTarget as HTMLButtonElement
              el.style.borderColor = 'var(--border2)'
              el.style.color = 'var(--text2)'
              el.style.background = CONTROL_BG
              el.style.boxShadow = 'none'
            }}>
            {langFlag[l]} {l.toUpperCase()}
          </button>
        )
      })}

    </>
  )

  /* home: no bar — just the controls floating at the top of the page */
  if (pathname === '/') {
    return (
      <div className="home-controls">
        <div className="home-controls-inner">
          {controls}
        </div>
      </div>
    )
  }

  return (
    <>
      <nav className="navbar-main" style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px', height: '56px', gap: '20px',
        background: bgColor,
        backdropFilter: 'blur(12px)',
        borderBottom: '0.5px solid var(--border)',
        fontFamily: 'var(--font-mono)',
      }}>
        {/* lugar do caminho (breadcrumb) de cada página, que o CSS fixa aqui à esquerda */}
        <span className="navbar-crumb-slot" aria-hidden="true" />

        {/* desktop section links — portfolio side only */}
        {showPortfolioLinks && (
          <div className="nav-links-desktop" style={{ display: 'flex', gap: '32px' }}>
            {navLinks[lang].map((label, i) => (
              <Link key={i} href={anchors[i]}
                style={{ fontSize: '12px', color: 'var(--text2)', textDecoration: 'none', letterSpacing: '0.04em', transition: 'color 0.2s' }}
                onClick={e => handleAnchorClick(e, anchors[i])}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--blue)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}>
                {label}
              </Link>
            ))}
          </div>
        )}

        {/* seções das áreas editoriais: título + ícone; descrição aparece no hover */}
        {isEditorialArea && (
          <div className="nav-links-desktop nav-sections">
            {EXPLORE_LINKS.map(item => {
              const active = isRouteActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-section${active ? ' is-active' : ''}`}
                  style={{ '--c': item.color } as CSSProperties}
                  aria-current={active ? 'page' : undefined}
                  aria-describedby={`tip-${item.icon}`}
                >
                  <SectionIcon name={item.icon} />
                  {item.title[lang]}
                  <span id={`tip-${item.icon}`} role="tooltip" className="nav-section-tip">{item.description[lang]}</span>
                </Link>
              )
            })}
          </div>
        )}

        {/* desktop controls */}
        <div className="nav-links-desktop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {controls}
        </div>

        {/* mobile controls */}
        <div style={{ display: 'none', alignItems: 'center', gap: '8px' }} className="nav-mobile-menu">
          {(['pt', 'en'] as const).map(l => {
            const isActive = lang === l
            const h = langHover[l]
            return (
              <button key={l} onClick={() => setLang(l)} style={{
                fontSize: '11px', fontFamily: 'var(--font-mono)',
                padding: '3px 9px', borderRadius: '20px',
                border: `0.5px solid ${isActive ? (l === 'pt' ? 'var(--green)' : 'var(--red)') : 'var(--border2)'}`,
                background: isActive ? (l === 'pt' ? 'var(--green-dim)' : 'var(--red-dim)') : 'transparent',
                color: isActive ? (l === 'pt' ? 'var(--green)' : 'var(--red)') : 'var(--text2)',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  if (isActive) return
                  const el = e.currentTarget as HTMLButtonElement
                  el.style.borderColor = h.border
                  el.style.color = h.color
                  el.style.background = h.bg
                  el.style.boxShadow = h.glow
                }}
                onMouseLeave={e => {
                  if (isActive) return
                  const el = e.currentTarget as HTMLButtonElement
                  el.style.borderColor = 'var(--border2)'
                  el.style.color = 'var(--text2)'
                  el.style.background = 'transparent'
                  el.style.boxShadow = 'none'
                }}>
                {langFlag[l]} {l.toUpperCase()}
              </button>
            )
          })}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            width: '28px', height: '28px', borderRadius: '6px',
            border: '0.5px solid var(--border2)', background: 'transparent',
            color: 'var(--text2)', cursor: 'pointer', fontSize: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* mobile dropdown menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: '56px', left: 0, right: 0, zIndex: 99,
          background: bgColor,
          borderBottom: '0.5px solid var(--border)',
          padding: '16px 20px',
          display: 'flex', flexDirection: 'column', gap: '4px',
        }}>
          {showBlogShortcut && (
            <Link href={BLOG_SHORTCUT.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '13px', color: 'var(--text2)',
                textDecoration: 'none', padding: '10px 0',
                borderBottom: '0.5px solid var(--border)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = COFFEE)}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}>
              {BLOG_SHORTCUT.title[lang]}
            </Link>
          )}
          {isEditorialArea && EXPLORE_LINKS.map(item => {
            const active = isRouteActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`nav-section-mobile${active ? ' is-active' : ''}`}
                style={{ '--c': item.color } as CSSProperties}
                aria-current={active ? 'page' : undefined}
              >
                <SectionIcon name={item.icon} />
                <span>
                  <span className="nav-section-mobile-title">{item.title[lang]}</span>
                  <span className="nav-section-mobile-desc">{item.description[lang]}</span>
                </span>
              </Link>
            )
          })}
          {showPortfolioLinks && navLinks[lang].map((label, i) => (
            <Link key={i} href={anchors[i]}
              onClick={e => { setMenuOpen(false); handleAnchorClick(e, anchors[i]) }}
              style={{
                fontSize: '13px', color: 'var(--text2)',
                textDecoration: 'none', padding: '10px 0',
                borderBottom: '0.5px solid var(--border)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--blue)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
