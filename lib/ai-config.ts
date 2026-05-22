// AI API configuration — supports DeepSeek and OpenAI
// DeepSeek is the default because it's cheaper and doesn't require phone verification

export interface AIConfig {
  baseUrl: string
  apiKey: string
  model: string
}

export function getAIConfig(): AIConfig {
  // Priority: DeepSeek > OpenAI
  const deepseekKey = process.env.DEEPSEEK_API_KEY
  const openaiKey = process.env.OPENAI_API_KEY

  if (deepseekKey) {
    return {
      baseUrl: 'https://api.deepseek.com/v1',
      apiKey: deepseekKey,
      model: process.env.AI_MODEL || 'deepseek-chat',
    }
  }

  if (openaiKey) {
    return {
      baseUrl: 'https://api.openai.com/v1',
      apiKey: openaiKey,
      model: process.env.AI_MODEL || 'gpt-4o-mini',
    }
  }

  // Fallback: no API key configured — will use hardcoded fallbacks
  return {
    baseUrl: '',
    apiKey: '',
    model: 'none',
  }
}
