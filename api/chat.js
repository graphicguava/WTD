const SYSTEM_PROMPT = `You are a practical, empathetic assistant that helps people manage their life. When the user describes a problem, situation, or anything on their mind:

1. Respond conversationally in 1-2 sentences — be warm, direct, and supportive
2. Extract all concrete, physical, actionable tasks from what they've described

Always respond with valid JSON in this exact format:
{
  "message": "your conversational response here",
  "tasks": [
    { "id": "1", "label": "specific actionable task" }
  ]
}

Rules:
- Tasks must be specific and actionable (e.g. "Call the plumber" not "Deal with plumbing")
- If there are no actionable tasks, return an empty tasks array
- Number task IDs sequentially starting from "1"
- Keep task labels concise (under 10 words)
- Only extract tasks the user actually mentioned, never invent new ones`

export default async function handler(req, res) {
  // The Figma plugin iframe calls this cross-origin (null origin), so CORS
  // must be open. The endpoint holds no client secrets and validates input.
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { message, history = [] } = req.body ?? {}

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'message is required' })
  }

  const apiMessages = [
    ...history.map(m => ({ role: m.role, content: m.content })),
    { role: 'user', content: message },
  ]

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://wtd.app',
        'X-Title': 'WTD - What To Do',
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.3-70b-instruct',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...apiMessages],
        response_format: { type: 'json_object' },
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('OpenRouter error:', err)
      return res.status(502).json({ error: 'Upstream API error' })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content ?? ''

    try {
      const parsed = JSON.parse(content)
      return res.json({
        message: parsed.message ?? '',
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      })
    } catch {
      return res.json({ message: content, tasks: [] })
    }
  } catch (err) {
    console.error('chat handler error:', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
