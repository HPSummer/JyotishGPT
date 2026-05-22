'use client'

import { type Language } from '@/lib/constants'
import { t, tr } from '@/lib/translations'
import { LANGUAGES } from '@/lib/constants'

interface HeaderProps {
  lang: Language
  onLangChange: (lang: Language) => void
}

export default function Header({ lang, onLangChange }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cosmic-dark/80 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl">🕉️</span>
          <span className="text-xl font-heading text-gold-light glow-gold hidden sm:inline">
            {tr(t.siteName, lang)}
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="/daily" className="text-sm text-sans hover:text-gold-light transition-colors">
            {tr(t.nav.daily, lang)}
          </a>
          <a href="/kundli" className="text-sm text-sans hover:text-gold-light transition-colors">
            {tr(t.nav.kundli, lang)}
          </a>
          <a href="/pricing" className="text-sm text-sans hover:text-gold-light transition-colors">
            {tr(t.nav.pricing, lang)}
          </a>
        </nav>

        {/* Language Switcher */}
        <div className="flex items-center gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => onLangChange(l.code)}
              className={`px-2 py-1 text-xs rounded transition-all ${
                lang === l.code
                  ? 'bg-gold/20 text-gold-light border border-gold/30'
                  : 'text-sans hover:text-gold-light'
              }`}
            >
              {l.native}
            </button>
          ))}
        </div>

        {/* Mobile Nav Toggle - simple dropdown */}
        <div className="md:hidden">
          <details className="relative">
            <summary className="list-none text-sans hover:text-gold-light cursor-pointer text-sm px-2 py-1">
              ☰
            </summary>
            <div className="absolute right-0 top-8 cosmic-card p-3 min-w-[160px] flex flex-col gap-2">
              <a href="/daily" className="text-sm text-sans hover:text-gold-light py-1">{tr(t.nav.daily, lang)}</a>
              <a href="/kundli" className="text-sm text-sans hover:text-gold-light py-1">{tr(t.nav.kundli, lang)}</a>
              <a href="/pricing" className="text-sm text-sans hover:text-gold-light py-1">{tr(t.nav.pricing, lang)}</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
