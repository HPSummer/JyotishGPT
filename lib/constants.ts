// Constants for Jyotish (Indian Vedic Astrology)
// 12 Rashis (Zodiac Signs) in 3 languages
export const RASHIS = [
  { id: 'mesha', en: 'Mesha (Aries)', hi: 'मेष (Aries)', ta: 'மேஷம் (Aries)', symbol: '♈', dates: 'Apr 14 - May 14' },
  { id: 'vrishabha', en: 'Vrishabha (Taurus)', hi: 'वृषभ (Taurus)', ta: 'ரிஷபம் (Taurus)', symbol: '♉', dates: 'May 15 - Jun 14' },
  { id: 'mithuna', en: 'Mithuna (Gemini)', hi: 'मिथुन (Gemini)', ta: 'மிதுனம் (Gemini)', symbol: '♊', dates: 'Jun 15 - Jul 14' },
  { id: 'karka', en: 'Karka (Cancer)', hi: 'कर्क (Cancer)', ta: 'கடகம் (Cancer)', symbol: '♋', dates: 'Jul 15 - Aug 14' },
  { id: 'simha', en: 'Simha (Leo)', hi: 'सिंह (Leo)', ta: 'சிம்மம் (Leo)', symbol: '♌', dates: 'Aug 15 - Sep 14' },
  { id: 'kanya', en: 'Kanya (Virgo)', hi: 'कन्या (Virgo)', ta: 'கன்னி (Virgo)', symbol: '♍', dates: 'Sep 15 - Oct 14' },
  { id: 'tula', en: 'Tula (Libra)', hi: 'तुला (Libra)', ta: 'துலாம் (Libra)', symbol: '♎', dates: 'Oct 15 - Nov 14' },
  { id: 'vrischika', en: 'Vrischika (Scorpio)', hi: 'वृश्चिक (Scorpio)', ta: 'விருச்சிகம் (Scorpio)', symbol: '♏', dates: 'Nov 15 - Dec 14' },
  { id: 'dhanus', en: 'Dhanus (Sagittarius)', hi: 'धनु (Sagittarius)', ta: 'தனுசு (Sagittarius)', symbol: '♐', dates: 'Dec 15 - Jan 13' },
  { id: 'makara', en: 'Makara (Capricorn)', hi: 'मकर (Capricorn)', ta: 'மகரம் (Capricorn)', symbol: '♑', dates: 'Jan 14 - Feb 12' },
  { id: 'kumbha', en: 'Kumbha (Aquarius)', hi: 'कुंभ (Aquarius)', ta: 'கும்பம் (Aquarius)', symbol: '♒', dates: 'Feb 13 - Mar 13' },
  { id: 'meena', en: 'Meena (Pisces)', hi: 'मीन (Pisces)', ta: 'மீனம் (Pisces)', symbol: '♓', dates: 'Mar 14 - Apr 13' },
]

export function getRashiByDate(day: number, month: number) {
  const cutoff = (m: number) => {
    const cutoffs = [14, 15, 15, 15, 15, 15, 15, 15, 15, 14, 13, 14]
    return cutoffs[m - 1] || 14
  }
  let index = month - 1
  if (day < cutoff(month)) index = (index - 1 + 12) % 12
  return RASHIS[index]
}

export type Language = 'en' | 'hi' | 'ta'

export const LANGUAGES: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
]
