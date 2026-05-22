'use client'

import { type Language } from '@/lib/constants'
import { t, tr } from '@/lib/translations'

interface FooterProps {
  lang: Language
}

export default function Footer({ lang }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-gold/10 py-8 px-4 mt-20">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-lg">🕉️</span>
          <span className="text-lg font-heading text-gold-light">{tr(t.siteName, lang)}</span>
        </div>
        <p className="text-xs text-sans/60 max-w-xl mx-auto mb-3">
          {tr(t.footer.disclaimer, lang)}
        </p>
        <p className="text-xs text-sans/40">
          {tr(t.footer.rights, lang)}
        </p>
      </div>
    </footer>
  )
}
