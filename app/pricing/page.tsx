'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StarBackground from '@/components/StarBackground'
import { type Language } from '@/lib/constants'
import { t, tr } from '@/lib/translations'

const plans = t.pricing.plans

export default function PricingPage() {
  const [lang, setLang] = useState<Language>('en')

  return (
    <div className="relative min-h-screen">
      <StarBackground />
      <Header lang={lang} onLangChange={setLang} />

      <main className="relative z-10 pt-24 pb-16 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-5xl mb-4 block">💰</span>
          <h1 className="text-3xl md:text-4xl font-heading text-gold-light glow-gold mb-3">
            {tr(t.pricing.title, lang)}
          </h1>
          <p className="text-sans text-sm">
            {tr(t.pricing.subtitle, lang)}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`cosmic-card p-6 md:p-8 flex flex-col relative ${
                i === 1 ? 'border-gold/50 ring-1 ring-gold/30' : ''
              }`}
            >
              {i === 1 && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-cosmic-dark text-xs font-bold px-4 py-1 rounded-full">
                  {tr(t.pricing.popular, lang)}
                </span>
              )}
              <div className="text-center mb-6">
                <h3 className="text-lg font-heading text-gold-light mb-2">{plan.name[lang]}</h3>
                <div className="text-3xl font-bold text-white glow-gold">{plan.price}</div>
                <p className="text-xs text-sans mt-1">{tr(t.pricing.per, lang)}</p>
                <p className="text-xs text-sans/60 mt-2">{plan.desc[lang]}</p>
              </div>
              <ul className="flex-1 space-y-3 mb-6">
                {plan.features.map((feat, fi) => (
                  <li key={fi} className="flex items-start gap-2 text-sm text-sans">
                    <span className="text-gold-light mt-0.5">✓</span>
                    {feat[lang]}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  const amounts: Record<number, string> = { 0: '99', 1: '399', 2: '199' }
                  const upi = `upi://pay?pa=your-upi-id@paytm&pn=JyotishGPT&am=${amounts[i]}&cu=INR&tn=JyotishGPT ${plan.name.en}`
                  window.open(upi, '_blank')
                }}
                className="btn-gold w-full py-3 text-center block text-sm"
              >
                {tr(t.pricing.cta, lang)} — {plan.price}
              </a>
            </div>
          ))}
        </div>

        {/* Payment Info */}
        <div className="cosmic-card p-6 mt-8 text-center">
          <p className="text-sm text-sans">
            {lang === 'en' ? '🔒 Pay via UPI (GPay / PhonePe / PayTM). Your birth details are never stored on our servers.' :
             lang === 'hi' ? '🔒 UPI (GPay/PhonePe/PayTM) से भुगतान करें। आपके जन्म विवरण हमारे सर्वर पर कभी संग्रहीत नहीं होते।' :
             '🔒 UPI (GPay/PhonePe/PayTM) மூலம் செலுத்தவும். உங்கள் பிறந்த விவரங்கள் எங்கள் சேவையகங்களில் ஒருபோதும் சேமிக்கப்படாது.'}
          </p>
          <p className="text-xs text-sans/40 mt-2">
            {tr(t.footer.disclaimer, lang)}
          </p>
        </div>

        {/* FAQ */}
        <div className="mt-12 max-w-2xl mx-auto">
          <h2 className="text-xl font-heading text-gold-light text-center mb-6">
            {lang === 'en' ? 'Frequently Asked Questions' :
             lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' :
             'அடிக்கடி கேட்கப்படும் கேள்விகள்'}
          </h2>
          <div className="space-y-3">
            {[
              {
                q: { en: 'How accurate is the AI Kundli?', hi: 'AI कुंडली कितनी सटीक है?', ta: 'AI குண்டலி எவ்வளவு துல்லியமானது?' },
                a: { en: 'Our AI is trained on vast Vedic astrology texts and principles. It provides insightful interpretations based on planetary positions, but like all astrology, it should be used for guidance and reflection.', hi: 'हमारा AI वैदिक ज्योतिष ग्रंथों और सिद्धांतों पर प्रशिक्षित है। यह ग्रहों की स्थिति के आधार पर व्याख्या प्रदान करता है।', ta: 'எங்கள் AI வேத ஜோதிட நூல்கள் மற்றும் கொள்கைகளில் பயிற்சி பெற்றுள்ளது. இது கிரக நிலைகளின் அடிப்படையில் விளக்கங்களை வழங்குகிறது.' },
              },
              {
                q: { en: 'Do you store my birth details?', hi: 'क्या आप मेरे जन्म विवरण संग्रहीत करते हैं?', ta: 'என் பிறந்த விவரங்களை நீங்கள் சேமிக்கிறீர்களா?' },
                a: { en: 'No. All birth details are processed in real-time and never stored on our servers. Your privacy is guaranteed.', hi: 'नहीं। सभी जन्म विवरण रीयल-टाइम में संसाधित होते हैं और हमारे सर्वर पर कभी संग्रहीत नहीं होते।', ta: 'இல்லை. அனைத்து பிறந்த விவரங்களும் நிகழ்நேரத்தில் செயலாக்கப்படுகின்றன, எங்கள் சேவையகங்களில் சேமிக்கப்படுவதில்லை.' },
              },
              {
                q: { en: 'How do I pay?', hi: 'मैं भुगतान कैसे करूं?', ta: 'நான் எப்படி செலுத்துவது?' },
                a: { en: 'Click any plan and pay via UPI (Google Pay, PhonePe, or PayTM). No account or subscription needed.', hi: 'किसी भी योजना पर क्लिक करें और UPI (Google Pay, PhonePe, या PayTM) से भुगतान करें।', ta: 'எந்த திட்டத்தையும் கிளிக் செய்து UPI (Google Pay, PhonePe, அல்லது PayTM) மூலம் செலுத்தவும்.' },
              },
            ].map((faq, i) => (
              <details key={i} className="cosmic-card p-4 group">
                <summary className="text-sm text-gold-light cursor-pointer list-none flex items-center justify-between">
                  {faq.q[lang]}
                  <span className="text-sans group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs text-sans mt-2 pt-2 border-t border-gold/10">
                  {faq.a[lang]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  )
}
