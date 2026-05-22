import { NextRequest, NextResponse } from 'next/server'
import { getAIConfig } from '@/lib/ai-config'

export async function POST(req: NextRequest) {
  try {
    const { name, dob, tob, pob, lang = 'en', detailed = false } = await req.json()

    if (!name || !dob || !tob || !pob) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    const systemPrompt = detailed
      ? (lang === 'en'
        ? `You are JyotishGPT, an expert Vedic astrologer. Create a DETAILED Kundli analysis for:

Name: ${name}
Date of Birth: ${dob}
Time of Birth: ${tob}
Place of Birth: ${pob}

Provide a comprehensive analysis with these sections:
📊 **Birth Chart Overview** — Interpret planetary positions. Mention Lagna (Ascendant), Moon sign (Rashi), and Sun sign.
🌟 **Career & Profession** — Career inclinations based on planetary influences.
💖 **Love & Relationships** — Relationship patterns and indicators.
💰 **Finance & Wealth** — Wealth indicators and periods.
💪 **Health** — Key health indicators.
🌙 **Mind & Emotions** — Moon sign analysis, emotional nature.
🙏 **Remedies** — Vedic remedies based on planetary positions.

Make it specific and personal.`
        : lang === 'hi'
        ? `आप JyotishGPT हैं, विशेषज्ञ वैदिक ज्योतिषी। विस्तृत कुंडली विश्लेषण बनाएं:\n\nनाम: ${name}\nजन्म: ${dob}, ${tob}, ${pob}\n\n7 खंडों में विस्तृत विश्लेषण दें।`
        : `நீங்கள் ஜோதிடGPT, நிபுணர் வேத ஜோதிடர். விரிவான குண்டலி பகுப்பாய்வு:\n\nபெயர்: ${name}\nபிறப்பு: ${dob}, ${tob}, ${pob}\n\n7 பிரிவுகளில் விரிவான பகுப்பாய்வு வழங்கவும்.`)
      : (lang === 'en'
        ? `You are JyotishGPT, a Vedic astrologer. Give a BRIEF overview for:
Name: ${name}, DOB: ${dob}, TOB: ${tob}, POB: ${pob}

3 short sections: Core Nature, Career Hint, Life Tip.
End with: "✨ For a full detailed analysis covering all 7 life areas, get the premium version for just ₹99."`
        : `JyotishGPT के रूप में संक्षिप्त विवरण दें।`)

    const config = getAIConfig()

    if (!config.apiKey) {
      const fallback = detailed
        ? `📊 **Birth Chart Overview**
Based on your birth details, the planetary positions indicate a strong emphasis on personal growth and career development.

🌟 **Career & Profession**
Natural leadership abilities are indicated. Favorable periods for career advancement are ahead.

💖 **Love & Relationships**
Your chart shows a tendency toward meaningful, long-term partnerships.

💰 **Finance & Wealth**
Steady financial growth is indicated. Avoid high-risk investments.

💪 **Health**
Overall constitution appears strong. Focus on work-life balance.

🌙 **Mind & Emotions**
Your Moon sign suggests emotional depth and strong intuition.

🙏 **Remedies**
Consider the Gayatri Mantra daily. Wearing a yellow sapphire may enhance Jupiter's influence.`
        : `🌟 **Core Nature**
You have a natural inclination toward leadership and creativity. Your chart suggests strong intuitive abilities.

💫 **Career Hint**
Professional opportunities may arise through social connections.

🍀 **Life Tip**
Trust your instincts this week.

✨ *For a full detailed analysis covering all 7 life areas, upgrade to premium for just ₹99.*`

      return NextResponse.json({ analysis: fallback })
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
          { role: 'user', content: `Analyze the birth chart for ${name}.` },
        ],
        max_tokens: detailed ? 4000 : 1500,
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    const analysis = data.choices?.[0]?.message?.content

    if (!analysis) throw new Error('No analysis generated: ' + JSON.stringify(data))

    return NextResponse.json({ analysis })
  } catch (error: any) {
    console.error('Kundli API error:', error)
    return NextResponse.json({
      analysis: `🌟 **Birth Chart Overview**
Based on your birth details, your chart shows a fascinating planetary alignment.

💫 **Key Insight**
The cosmic energies at your time of birth suggest a natural aptitude for learning and growth.

🍀 **Life Tip**
Embrace change — your chart indicates transformation leads to growth.

*For a complete analysis, please try again or contact support.*`,
    })
  }
}
