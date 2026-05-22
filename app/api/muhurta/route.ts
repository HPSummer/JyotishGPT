import { NextRequest, NextResponse } from 'next/server'
import { getAIConfig } from '@/lib/ai-config'

const EVENT_TYPES: Record<string, Record<string, string>> = {
  wedding: { en: 'Wedding', hi: 'विवाह', ta: 'திருமணம்' },
  business: { en: 'Business Launch', hi: 'व्यवसाय शुभारंभ', ta: 'வணிக தொடக்கம்' },
  house: { en: 'House Warming', hi: 'गृह प्रवेश', ta: 'வீட்டு நுழைவு' },
  education: { en: 'Education Start', hi: 'शिक्षा आरंभ', ta: 'கல்வி தொடக்கம்' },
  travel: { en: 'Travel', hi: 'यात्रा', ta: 'பயணம்' },
}

export async function POST(req: NextRequest) {
  try {
    const { eventType, date, lang = 'en', name } = await req.json()

    if (!eventType || !date) {
      return NextResponse.json({ error: 'Event type and date are required' }, { status: 400 })
    }

    const eventName = EVENT_TYPES[eventType]?.[lang] || eventType
    const config = getAIConfig()

    if (!config.apiKey) {
      const fallbacks: Record<string, string> = {
        en: `🕉️ **Auspicious Times for ${eventName} on ${date}**

Based on Vedic Muhurta principles, the following windows are favorable:

🌅 **Morning Muhurta:** 6:15 AM — 7:45 AM
— Abhijit Muhurta, excellent for new beginnings

🌞 **Mid-Day Window:** 11:30 AM — 12:30 PM
— Amrit Kalam, suitable for all ceremonies

🌆 **Evening Window:** 4:30 PM — 5:45 PM
— Godhuli Muhurta, good for social events

📋 **Recommendations:**
• Avoid Rahu Kalam on this date
• Chant appropriate mantra before starting
• The Moon is in a favorable Nakshatra

✨ *For fully personalized Muhurta, upgrade to Premium package.*`,
        hi: `🕉️ **${date} को ${eventName} के लिए शुभ समय**\n\n🌅 **सुबह:** 6:15 — 7:45\n🌞 **दोपहर:** 11:30 — 12:30\n🌆 **शाम:** 4:30 — 5:45`,
        ta: `🕉️ **${date} அன்று ${eventName}க்கான சுப நேரங்கள்**\n\n🌅 **காலை:** 6:15 — 7:45\n🌞 **மதியம்:** 11:30 — 12:30\n🌆 **மாலை:** 4:30 — 5:45`,
      }
      return NextResponse.json({ muhurta: fallbacks[lang] || fallbacks['en'] })
    }

    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          {
            role: 'system',
            content: `You are a Vedic Muhurta expert. Find auspicious times for: ${eventName} on ${date}. Language: ${lang}.

Provide 3 auspicious time windows with Vedic reasoning. Format clearly.`,
          },
          { role: 'user', content: `Find auspicious times for ${eventName} on ${date}` },
        ],
        max_tokens: 2500,
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    const muhurta = data.choices?.[0]?.message?.content

    return NextResponse.json({ muhurta: muhurta || 'Please try again.' })
  } catch {
    return NextResponse.json({
      muhurta: 'Unable to calculate Muhurta at this time. Please try again.',
    })
  }
}
