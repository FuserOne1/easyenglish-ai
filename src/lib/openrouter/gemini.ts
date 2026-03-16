import { openRouterApiKey, geminiModel } from './config'

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1'

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface ChatOptions {
  messages: ChatMessage[]
  temperature?: number
  maxTokens?: number
}

/**
 * Отправляет запрос к Gemini через OpenRouter
 */
export async function chatWithGemini(options: ChatOptions): Promise<string> {
  const { messages, temperature = 0.7, maxTokens = 1000 } = options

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
        model: geminiModel,
        messages,
        temperature,
        max_tokens: maxTokens,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(`OpenRouter API Error: ${error.message || response.statusText}`)
    }

    const data = await response.json()
    return data.choices?.[0]?.message?.content || ''
  } catch (error) {
    console.error('Gemini chat error:', error)
    throw error
  }
}

/**
 * Генерация объяснения грамматического правила
 */
export async function explainGrammar(topic: string, level: string): Promise<string> {
  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `Ты - профессиональный преподаватель английского языка. 
Объясняй грамматические правила понятно, с примерами. 
Уровень студента: ${level}.
Давай подробные объяснения, но не перегружай теорией. 
Показывай примеры использования в реальной жизни.`,
    },
    {
      role: 'user',
      content: `Объясни тему: ${topic}`,
    },
  ]

  return chatWithGemini({ messages, temperature: 0.5, maxTokens: 1500 })
}

/**
 * Генерация упражнений для практики
 */
export async function generateExercises(
  topic: string,
  level: string,
  count: number = 5
): Promise<any[]> {
  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `Ты - преподаватель английского. Создавай упражнения для практики.
Уровень: ${level}. Тема: ${topic}.
Верни JSON массив упражнений с полями:
- type: "multiple_choice" | "fill_blank" | "translate" | "listening"
- question: текст вопроса
- options: массив вариантов (для multiple_choice)
- correctAnswer: правильный ответ
- explanation: объяснение ответа`,
    },
    {
      role: 'user',
      content: `Создай ${count} упражнений по теме "${topic}" для уровня ${level}`,
    },
  ]

  const response = await chatWithGemini({ messages, temperature: 0.8, maxTokens: 2000 })
  
  try {
    const jsonMatch = response.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return []
  } catch {
    console.error('Failed to parse exercises JSON')
    return []
  }
}

/**
 * Проверка открытого ответа студента
 */
export async function checkAnswer(
  question: string,
  studentAnswer: string,
  correctAnswer: string
): Promise<{ isCorrect: boolean; feedback: string; score: number }> {
  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `Ты - преподаватель английского. Проверяй ответы студентов.
Будь конструктивным: укажи на ошибки, похвали за правильное.
Верни JSON: { isCorrect: boolean, feedback: string, score: number (0-100) }`,
    },
    {
      role: 'user',
      content: `Вопрос: ${question}
Правильный ответ: ${correctAnswer}
Ответ студента: ${studentAnswer}

Проверь ответ.`,
    },
  ]

  const response = await chatWithGemini({ messages, temperature: 0.3, maxTokens: 500 })
  
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return { isCorrect: false, feedback: 'Не удалось проверить ответ', score: 0 }
  } catch {
    return { isCorrect: false, feedback: 'Ошибка проверки', score: 0 }
  }
}

/**
 * Персонализированная рекомендация по обучению
 */
export async function getLearningRecommendation(
  level: string,
  weakPoints: string[],
  interests: string[]
): Promise<string> {
  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `Ты - AI-наставник по английскому. Давай персонализированные рекомендации.
Создай план обучения на основе уровня, слабых мест и интересов студента.`,
    },
    {
      role: 'user',
      content: `Уровень: ${level}
Слабые места: ${weakPoints.join(', ')}
Интересы: ${interests.join(', ')}

Что мне стоит изучать дальше? Дай конкретные рекомендации.`,
    },
  ]

  return chatWithGemini({ messages, temperature: 0.6, maxTokens: 1000 })
}
