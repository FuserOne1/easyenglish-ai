import { openRouterApiKey, gptAudioModel } from './config'

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1'

export interface AudioChatOptions {
  messages: Array<{ role: string; content: string }>
  modalities?: string[]
  temperature?: number
  maxTokens?: number
}

/**
 * Отправляет аудио-запрос к GPT-4o Audio через OpenRouter
 * Возвращает аудио-ответ в base64
 */
export async function chatWithAudio(options: AudioChatOptions): Promise<{
  textResponse: string
  audioResponse?: string // base64
}> {
  const { messages, modalities = ['text', 'audio'], temperature = 0.7, maxTokens = 500 } = options

  try {
    const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'Easy English AI',
      },
      body: JSON.stringify({
        model: gptAudioModel,
        messages,
        modalities,
        temperature,
        max_tokens: maxTokens,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(`OpenRouter API Error: ${error.message || response.statusText}`)
    }

    const data = await response.json()
    const choice = data.choices?.[0]?.message

    return {
      textResponse: choice?.content || '',
      audioResponse: choice?.audio?.data, // base64 encoded audio
    }
  } catch (error) {
    console.error('GPT Audio chat error:', error)
    throw error
  }
}

/**
 * Оценка произношения (через текстовое описание)
 * Поскольку прямой аудио-анализ недоступен, просим AI оценить транскрипцию
 */
export async function evaluatePronunciation(
  expectedText: string,
  recognizedText: string
): Promise<{ score: number; feedback: string; tips: string[] }> {
  const messages = [
    {
      role: 'system' as const,
      content: `Ты - преподаватель английского по произношению.
Сравни ожидаемый текст с распознанным.
Оцени точность произношения (0-100).
Дай обратную связь и советы по улучшению.
Верни JSON: { score: number, feedback: string, tips: string[] }`,
    },
    {
      role: 'user' as const,
      content: `Ожидаемый текст: "${expectedText}"
Распознанный текст: "${recognizedText}"

Оцени произношение.`,
    },
  ]

  const { textResponse } = await chatWithAudio({ messages, modalities: ['text'], temperature: 0.3 })

  try {
    const jsonMatch = textResponse.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return { score: 50, feedback: 'Не удалось оценить произношение', tips: [] }
  } catch {
    return { score: 50, feedback: 'Ошибка оценки', tips: [] }
  }
}

/**
 * Генерация диалога для практики
 */
export async function generateDialogue(
  scenario: string,
  level: string
): Promise<Array<{ speaker: string; text: string }>> {
  const messages = [
    {
      role: 'system' as const,
      content: `Ты - преподаватель английского. Создавай диалоги для практики.
Сценарий: ${scenario}. Уровень: ${level}.
Верни JSON массив: [{ speaker: "A" | "B", text: string }]`,
    },
    {
      role: 'user' as const,
      content: `Создай диалог для ситуации: ${scenario}`,
    },
  ]

  const { textResponse } = await chatWithAudio({ messages, modalities: ['text'], temperature: 0.8 })

  try {
    const jsonMatch = textResponse.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return []
  } catch {
    return []
  }
}
