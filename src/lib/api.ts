import type { SuggestedTask } from '@/types'

interface HistoryItem {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatResponse {
  message: string
  tasks: SuggestedTask[]
}

// Empty on the web (same-origin relative URL); the Figma plugin build sets
// VITE_API_BASE_URL because relative URLs don't resolve in its sandboxed iframe.
const API_BASE: string = import.meta.env.VITE_API_BASE_URL ?? ''

export async function sendChatMessage(
  userMessage: string,
  history: HistoryItem[],
): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: userMessage, history }),
  })

  if (!res.ok) throw new Error(`API error ${res.status}`)

  return res.json() as Promise<ChatResponse>
}
