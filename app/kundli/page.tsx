'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StarBackground from '@/components/StarBackground'
import { type Language, RASHIS } from '@/lib/constants'
import { t, tr } from '@/lib/translations'

export default function KundliPage() {
  const [lang, setLang] = useState<Language>('en')
  const [form, setForm] = useState({ name: '', dob: '', tob: '', pob: '' })
  const [result, setResult] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [paid, setPaid] = useState(false)
  const [step, setStep] = useState<'form' | 'preview' | 'paid'>('form')

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleGenerate = async (isPaid: boolean) => {
    if (!form.name || !form.dob || !form.tob || !form.pob) return
    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/kundli', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang, detailed: isPaid }),
      })
      const data = await res.json()
      setResult(data.analysis || data.error)
      setPaid(isPaid)
      setStep(isPaid ? 'paid' : 'preview')
    } catch {
      setResult('Failed to generate analysis. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="relative min-h-screen">
      <StarBackground />
      <Header lang={lang} onLangChange={setLang} />

      <main className="relative z-10 pt-24 pb-16 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-5xl mb-4 block">🌟</span>
          <h1 className="text-3xl md:text-4xl font-heading text-gold-light glow-gold mb-3">
            {tr(t.kundli.title, lang)}
          </h1>
          <p className="text-sans text-sm max-w-lg mx-auto">
            {tr(t.kundli.subtitle, lang)}
          </p>
        </div>

        {/* Input Form */}
        <div className="cosmic-card p-6 md:p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm text-sans mb-1">{tr(t.kundli.name, lang)}</label>
              <input
                className="cosmic-input"
                placeholder={tr(t.kundli.placeholder.name, lang)}
                value={form.name}
                onChange={e => handleChange('name', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-sans mb-1">{tr(t.kundli.dob, lang)}</label>
              <input
                type="date"
                className="cosmic-input"
                value={form.dob}
                onChange={e => handleChange('dob', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-sans mb-1">{tr(t.kundli.tob, lang)}</label>
              <input
                type="time"
                className="cosmic-input"
                value={form.tob}
                onChange={e => handleChange('tob', e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-sans mb-1">{tr(t.kundli.pob, lang)}</label>
              <input
                className="cosmic-input"
                placeholder={tr(t.kundli.placeholder.pob, lang)}
                value={form.pob}
                onChange={e => handleChange('pob', e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={() => handleGenerate(false)}
              disabled={loading || !form.name || !form.dob || !form.tob || !form.pob}
              className="flex-1 px-6 py-3 rounded-lg border border-gold/30 text-gold-light hover:bg-gold/10 transition-all disabled:opacity-40"
            >
              🔍 {tr(t.kundli.free, lang)}
            </button>
            <button
              onClick={() => handleGenerate(true)}
              disabled={loading || !form.name || !form.dob || !form.tob || !form.pob}
              className="btn-gold flex-1 px-6 py-3 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><span className="spinner !w-4 !h-4" /> Processing...</>
              ) : (
                <>✨ {tr(t.kundli.paid, lang)}</>
              )}
            </button>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div className="cosmic-card p-6 md:p-8 animate-float">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-heading text-gold-light">
                {step === 'paid' ? '📋 ' : '🔍 '}
                {form.name}
                {step === 'paid' ? "'s Detailed Kundli" : "'s Basic Preview"}
              </h2>
              {step === 'preview' && (
                <a
                  href={`/pricing?plan=basic`}
                  className="text-sm btn-gold px-4 py-2"
                >
                  {tr(t.kundli.paid, lang)} →
                </a>
              )}
            </div>
            <div
              className="text-sans leading-relaxed whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: result }}
            />
            {step === 'preview' && (
              <div className="mt-6 pt-4 border-t border-gold/10 text-center">
                <p className="text-sm text-sans mb-3">
                  {lang === 'en' ? 'This is a basic preview. Get the full detailed analysis for just ₹99' :
                   lang === 'hi' ? 'यह एक मूल पूर्वावलोकन है। केवल ₹99 में पूर्ण विस्तृत विश्लेषण प्राप्त करें' :
                   'இது ஒரு அடிப்படை முன்னோட்டம். வெறும் ₹99-இல் முழு விரிவான பகுப்பாய்வைப் பெறுங்கள்'}
                </p>
                <a href="/pricing" className="btn-gold px-8 py-3 inline-block">
                  ✨ {tr(t.kundli.paid, lang)}
                </a>
              </div>
            )}
          </div>
        )}

        {/* How it works */}
        {!result && (
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {[
              { step: '1', icon: '📝', title: { en: 'Enter Details', hi: 'विवरण दर्ज करें', ta: 'விவரங்களை உள்ளிடவும்' },
                desc: { en: 'Your name, date/time/place of birth', hi: 'आपका नाम, जन्म तिथि/समय/स्थान', ta: 'உங்கள் பெயர், பிறந்த தேதி/நேரம்/இடம்' } },
              { step: '2', icon: '🔮', title: { en: 'AI Analysis', hi: 'AI विश्लेषण', ta: 'AI பகுப்பாய்வு' },
                desc: { en: 'GPT-4o analyzes your Vedic birth chart', hi: 'GPT-4o आपकी वैदिक जन्म कुंडली का विश्लेषण करता है', ta: 'GPT-4o உங்கள் வேத பிறப்பு சாஸ்திரத்தை பகுப்பாய்வு செய்கிறது' } },
              { step: '3', icon: '📄', title: { en: 'Get Your Report', hi: 'अपनी रिपोर्ट प्राप्त करें', ta: 'உங்கள் அறிக்கையைப் பெறுங்கள்' },
                desc: { en: 'Detailed PDF report delivered instantly', hi: 'विस्तृत पीडीएफ रिपोर्ट तुरंत प्राप्त करें', ta: 'விரிவான PDF அறிக்கை உடனடியாக வழங்கப்படுகிறது' } },
            ].map((item, i) => (
              <div key={i} className="cosmic-card p-4 text-center">
                <span className="text-2xl block mb-2">{item.icon}</span>
                <h3 className="text-gold-light font-heading mb-1">{item.title[lang]}</h3>
                <p className="text-xs text-sans">{item.desc[lang]}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  )
}
