'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StarBackground from '@/components/StarBackground'
import { RASHIS, type Language } from '@/lib/constants'
import { t, tr } from '@/lib/translations'

function DailyContent() {
  const searchParams = useSearchParams()
  const [lang, setLang] = useState<Language>('en')
  const [selectedRashi, setSelectedRashi] = useState('')
  const [prediction, setPrediction] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const rashiFromUrl = searchParams.get('rashi')
    if (rashiFromUrl && RASHIS.find(r => r.id === rashiFromUrl)) {
      setSelectedRashi(rashiFromUrl)
    }
  }, [searchParams])

  const handleGetPrediction = async () => {
    if (!selectedRashi) return
    setLoading(true)
    setPrediction(null)

    try {
      const res = await fetch('/api/daily', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rashi: selectedRashi, lang }),
      })
      const data = await res.json()
      setPrediction(data.prediction || data.error)
    } catch {
      setPrediction('Failed to get prediction. Please try again.')
    }
    setLoading(false)
  }

  const selectedRashiData = RASHIS.find(r => r.id === selectedRashi)

  return (
    <div className="relative min-h-screen">
      <StarBackground />
      <Header lang={lang} onLangChange={setLang} />

      <main className="relative z-10 pt-24 pb-16 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-5xl mb-4 block">🌙</span>
          <h1 className="text-3xl md:text-4xl font-heading text-gold-light glow-gold mb-3">
            {tr(t.daily.title, lang)}
          </h1>
          <p className="text-sans text-sm inline-block cosmic-card px-4 py-1">
            {tr(t.daily.free, lang)}
          </p>
        </div>

        {/* Rashi Selection */}
        <div className="cosmic-card p-6 mb-8">
          <label className="block text-sm text-sans mb-4">{tr(t.daily.select, lang)}</label>
          <div className="rashi-grid">
            {RASHIS.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRashi(r.id)}
                className={`rashi-item ${selectedRashi === r.id ? 'active' : ''}`}
              >
                <span className="text-2xl">{r.symbol}</span>
                <span className="text-xs mt-1">{r[lang] || r.en}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGetPrediction}
          disabled={!selectedRashi || loading}
          className="btn-gold w-full py-4 text-lg flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="spinner !w-5 !h-5" />
              {tr(t.daily.loading, lang)}
            </>
          ) : (
            <>🔮 {tr(t.daily.generate, lang)}</>
          )}
        </button>

        {/* Prediction Result */}
        {prediction && (
          <div className="cosmic-card p-6 mt-8 animate-float">
            <div className="text-center mb-4">
              <span className="text-3xl">{selectedRashiData?.symbol}</span>
              <h2 className="text-xl font-heading text-gold-light mt-2">
                {tr(t.daily.today, lang)} {selectedRashiData?.[lang] || selectedRashiData?.en}
              </h2>
            </div>
            <div
              className="text-sans leading-relaxed whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: prediction }}
            />
            <div className="mt-6 pt-4 border-t border-gold/10 text-center">
              <a
                href={`/kundli?rashi=${selectedRashi}`}
                className="text-sm text-gold-light hover:text-gold transition-colors"
              >
                {lang === 'en' ? '📋 Want a deeper analysis? Get your personalized Kundli →' :
                 lang === 'hi' ? '📋 गहन विश्लेषण चाहिए? अपनी व्यक्तिगत कुंडली प्राप्त करें →' :
                 '📋 ஆழமான பகுப்பாய்வு வேண்டுமா? உங்கள் தனிப்பயன் குண்டலியைப் பெறுங்கள் →'}
              </a>
            </div>
          </div>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  )
}

export default function DailyPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-cosmic-dark flex items-center justify-center">
        <div className="spinner" />
      </div>
    }>
      <DailyContent />
    </Suspense>
  )
}
