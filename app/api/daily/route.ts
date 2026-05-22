import { NextRequest, NextResponse } from 'next/server'
import { RASHIS } from '@/lib/constants'
import { getAIConfig } from '@/lib/ai-config'

const today = new Date().toISOString().split('T')[0]

export async function POST(req: NextRequest) {
  try {
    const { rashi, lang = 'en' } = await req.json()

    if (!rashi) {
      return NextResponse.json({ error: 'Rashi is required' }, { status: 400 })
    }

    const rashiData = RASHIS.find(r => r.id === rashi)
    if (!rashiData) {
      return NextResponse.json({ error: 'Invalid rashi' }, { status: 400 })
    }

    const rashiName = rashiData[lang as keyof typeof rashiData] || rashiData.en

    const systemPrompt = lang === 'en'
      ? `You are JyotishGPT, an expert in Vedic astrology (Jyotish).
Generate a daily horoscope prediction for ${rashiName} (${rashiData.symbol}).
Today's date: ${today}

Format your response with these sections:
🌟 **Career & Business** — 2-3 sentences
💖 **Love & Relationships** — 2-3 sentences
💪 **Health & Wellness** — 1-2 sentences
💰 **Finance** — 1-2 sentences
🍀 **Lucky Tip of the Day** — 1 short sentence

Make it specific and personal. Ground it in Vedic astrology concepts. Keep the tone warm and insightful.`
      : lang === 'hi'
      ? `आप JyotishGPT हैं, वैदिक ज्योतिष के विशेषज्ञ।
${rashiName} (${rashiData.symbol}) के लिए दैनिक राशिफल तैयार करें।
आज की तिथि: ${today}

अपना उत्तर इन अनुभागों के साथ प्रारूपित करें:
🌟 **करियर और व्यवसाय** — 2-3 वाक्य
💖 **प्रेम और संबंध** — 2-3 वाक्य
💪 **स्वास्थ्य** — 1-2 वाक्य
💰 **वित्त** — 1-2 वाक्य
🍀 **दिन की शुभ टिप** — 1 छोटा वाक्य`
      : `நீங்கள் ஜோதிடGPT, வேத ஜோதிடத்தில் நிபுணர்.
${rashiName} (${rashiData.symbol})க்கான தினசரி ராசி கணிப்பை உருவாக்கவும்.
இன்றைய தேதி: ${today}

இந்த பிரிவுகளுடன் பதிலளிக்கவும்:
🌟 **கேரியர் மற்றும் வணிகம்** — 2-3 வாக்கியங்கள்
💖 **காதல் மற்றும் உறவுகள்** — 2-3 வாக்கியங்கள்
💪 **உடல்நலம்** — 1-2 வாக்கியங்கள்
💰 **நிதி** — 1-2 வாக்கியங்கள்
🍀 **இன்றைய அதிர்ஷ்ட குறிப்பு** — 1 சிறிய வாக்கியம்`

    const config = getAIConfig()

    if (!config.apiKey) {
      // Fallback when no API key configured
      const fallbacks: Record<string, string> = {
        en: `🌟 **Career & Business**\nToday brings clarity in professional matters for ${rashiName}. Your communication skills are sharp — perfect for important conversations.\n\n💖 **Love & Relationships**\nA favorable day for deepening connections. Open up to someone you trust.\n\n💪 **Health & Wellness**\nYour energy levels are stable. A short walk will do wonders.\n\n💰 **Finance**\nGood day to review your budget. Small savings add up.\n\n🍀 **Lucky Tip of the Day**\nWear something yellow to invite positive energy.`,
        hi: `🌟 **करियर और व्यवसाय**\nआज ${rashiName} के लिए करियर में स्पष्टता आएगी।\n\n💖 **प्रेम और संबंध**\nरिश्तों को मजबूत करने का अच्छा दिन।\n\n💪 **स्वास्थ्य**\nऊर्जा स्तर अच्छा है।\n\n💰 **वित्त**\nबचत पर ध्यान दें।\n\n🍀 **दिन की शुभ टिप**\nपीले रंग का कुछ पहनें।`,
        ta: `🌟 **கேரியர் மற்றும் வணிகம்**\n${rashiName}க்கு இன்று தொழில் ரீதியாக தெளிவு.\n\n💖 **காதல் மற்றும் உறவுகள்**\nஉறவுகளை வலுப்படுத்த சிறந்த நாள்.\n\n💪 **உடல்நலம்**\nஆற்றல் நிலை நன்றாக உள்ளது.\n\n💰 **நிதி**\nசேமிப்பில் கவனம் செலுத்துங்கள்.\n\n🍀 **இன்றைய அதிர்ஷ்ட குறிப்பு**\nமஞ்சள் நிறத்தை அணியுங்கள்.`,
      }
      return NextResponse.json({ prediction: fallbacks[lang] || fallbacks['en'] })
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
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Generate daily prediction for ${rashiName}` },
        ],
        max_tokens: 800,
        temperature: 0.8,
      }),
    })

    const data = await response.json()
    const prediction = data.choices?.[0]?.message?.content

    if (!prediction) {
      throw new Error('No prediction generated: ' + JSON.stringify(data))
    }

    return NextResponse.json({ prediction })
  } catch (error: any) {
    console.error('Daily API error:', error)
    return NextResponse.json({
      prediction: `🌟 **Career & Business**\nToday brings positive energy. Trust your intuition.\n\n💖 **Love & Relationships**\nA good day for meaningful conversations.\n\n💪 **Health & Wellness**\nStay hydrated and take breaks.\n\n💰 **Finance**\nAvoid impulse purchases today.\n\n🍀 **Lucky Tip of the Day**\nLight a lamp or candle to invite positive energy into your space.`,
    })
  }
}
