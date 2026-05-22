'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StarBackground from '@/components/StarBackground'
import { RASHIS, getRashiByDate, type Language } from '@/lib/constants'
import { t, tr } from '@/lib/translations'
import Image from 'next/image'

export default function HomePage() {
  const [lang, setLang] = useState<Language>('en')

  return (
    <div className="relative min-h-screen">
      <StarBackground />
      <Header lang={lang} onLangChange={setLang} />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center px-4 pt-20 pb-16 text-center">
          <div className="animate-float mb-6">
            <span className="text-7xl">🕉️</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading text-gold-light glow-gold mb-4">
            {tr(t.hero.title, lang)}
          </h1>
          <p className="text-lg md:text-xl text-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            {tr(t.hero.subtitle, lang)}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/kundli"
              className="btn-gold px-8 py-4 text-lg inline-flex items-center justify-center gap-2"
            >
              ✨ {tr(t.hero.cta, lang)}
            </a>
            <a
              href="/daily"
              className="px-8 py-4 text-lg inline-flex items-center justify-center gap-2 rounded-lg border border-gold/30 text-gold-light hover:bg-gold/10 transition-all"
            >
              🌙 {tr(t.hero.daily, lang)}
            </a>
          </div>

          {/* Preview Rashi Grid */}
          <div className="mt-16 w-full max-w-2xl">
            <p className="text-sm text-sans mb-4">
              {lang === 'en' ? 'What\'s your Rashi? Click to find out.' :
               lang === 'hi' ? 'आपकी राशि क्या है? जानने के लिए क्लिक करें।' :
               'உங்கள் ராசி என்ன? அறிய கிளிக் செய்யவும்.'}
            </p>
            <div className="rashi-grid">
              {RASHIS.slice(0, 12).map((r) => (
                <a
                  key={r.id}
                  href={`/daily?rashi=${r.id}`}
                  className="rashi-item group"
                >
                  <span className="text-2xl mb-1">{r.symbol}</span>
                  <span className="text-xs text-sans group-hover:text-gold-light transition-colors">
                    {r[lang] || r.en}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 py-20 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🌟',
                title: { en: 'Kundli Analysis', hi: 'कुंडली विश्लेषण', ta: 'குண்டலி பகுப்பாய்வு' },
                desc: { en: 'Detailed birth chart interpretation based on your exact time, date, and place of birth.', hi: 'आपके जन्म के सटीक समय, तिथि और स्थान के आधार पर विस्तृत जन्म कुंडली व्याख्या।', ta: 'உங்கள் சரியான நேரம், தேதி மற்றும் பிறந்த இடத்தின் அடிப்படையில் விரிவான பிறப்பு சாஸ்திர விளக்கம்.' },
              },
              {
                icon: '🌙',
                title: { en: 'Daily Rashi', hi: 'दैनिक राशिफल', ta: 'தினசரி ராசி' },
                desc: { en: 'Free daily predictions for all 12 Rashis. Updated every morning.', hi: 'सभी 12 राशियों के लिए मुफ्त दैनिक भविष्यवाणियां। हर सुबह अपडेट।', ta: 'அனைத்து 12 ராசிகளுக்கும் இலவச தினசரி கணிப்புகள். ஒவ்வொரு காலையிலும் புதுப்பிக்கப்படும்.' },
              },
              {
                icon: '⏰',
                title: { en: 'Muhurta', hi: 'मुहूर्त', ta: 'முகூர்த்தம்' },
                desc: { en: 'Find the most auspicious time for weddings, business launches, and important events.', hi: 'विवाह, व्यवसाय शुभारंभ और महत्वपूर्ण कार्यों के लिए सबसे शुभ समय खोजें।', ta: 'திருமணம், வணிக தொடக்கம் மற்றும் முக்கிய நிகழ்வுகளுக்கான மிகவும் சுப நேரத்தைக் கண்டறியவும்.' },
              },
            ].map((f, i) => (
              <div key={i} className="cosmic-card p-6 text-center hover:border-gold/40 transition-all">
                <span className="text-4xl block mb-3">{f.icon}</span>
                <h3 className="text-xl font-heading text-gold-light mb-2">{tr(f.title, lang)}</h3>
                <p className="text-sm text-sans leading-relaxed">{tr(f.desc, lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 text-center">
          <div className="cosmic-card max-w-2xl mx-auto p-10">
            <h2 className="text-2xl md:text-3xl font-heading text-gold-light mb-4">
              {lang === 'en' ? 'Ready to discover your cosmic blueprint?' :
               lang === 'hi' ? 'अपना ब्रह्मांडीय ब्लूप्रिंट खोजने के लिए तैयार हैं?' :
               'உங்கள் அண்ட வரைபடத்தைக் கண்டறிய தயாரா?'}
            </h2>
            <p className="text-sans mb-6">
              {lang === 'en' ? 'Start with a free daily Rashi prediction, or dive deep with a personalized Kundli analysis.' :
               lang === 'hi' ? 'मुफ्त दैनिक राशिफल से शुरू करें, या व्यक्तिगत कुंडली विश्लेषण के साथ गहराई में जाएं।' :
               'இலவச தினசரி ராசி கணிப்புடன் தொடங்குங்கள், அல்லது தனிப்பயனாக்கப்பட்ட குண்டலி பகுப்பாய்வுடன் ஆழமாகச் செல்லுங்கள்.'}
            </p>
            <a href="/kundli" className="btn-gold px-8 py-4 text-lg inline-block">
              ✨ {tr(t.hero.cta, lang)}
            </a>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  )
}
