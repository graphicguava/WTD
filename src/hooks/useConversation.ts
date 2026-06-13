import { useState, useCallback } from 'react'
import type { Message, SuggestedTask } from '@/types'
import { loadConversation, saveConversation } from '@/lib/storage'
import { sendChatMessage } from '@/lib/api'
import { uid } from '@/lib/uid'

// Try multiple strategies to find { message, tasks } in whatever string the
// model returned — handles direct JSON, JSON embedded in prose, and markdown
// code fences.
function extractStructured(raw: string): { message: string; tasks: SuggestedTask[] } | null {
  const candidates: string[] = [raw.trim()]

  // Strip markdown code fences: ```json ... ``` or ``` ... ```
  const stripped = raw.replace(/^```(?:json)?\s*/m, '').replace(/\s*```\s*$/m, '').trim()
  if (stripped !== raw.trim()) candidates.push(stripped)

  // Pull the first {...} block (handles JSON anywhere in surrounding prose)
  const match = raw.match(/\{[\s\S]*\}/)
  if (match) candidates.push(match[0])

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>
      if (typeof parsed.message === 'string') {
        return {
          message: parsed.message,
          tasks: Array.isArray(parsed.tasks) ? (parsed.tasks as SuggestedTask[]) : [],
        }
      }
    } catch { /* try next candidate */ }
  }

  return null
}

export function useConversation() {
  const [messages, setMessages] = useState<Message[]>(() => loadConversation())
  const [loading, setLoading] = useState(false)

  const persist = useCallback((msgs: Message[]) => {
    setMessages(msgs)
    saveConversation(msgs)
  }, [])

  const sendMessage = useCallback(
    async (text: string) => {
      const userMsg: Message = {
        id: uid(),
        role: 'user',
        content: text.trim(),
        createdAt: Date.now(),
      }

      const history = messages.map(m => ({ role: m.role, content: m.content }))
      const withUser = [...messages, userMsg]
      persist(withUser)
      setLoading(true)

      try {
        const res = await sendChatMessage(text.trim(), history)

        const structured = extractStructured(res.message ?? '')
        const msgText = structured?.message ?? res.message ?? ''
        const tasks: SuggestedTask[] = structured?.tasks ?? res.tasks ?? []

        const assistantMsg: Message = {
          id: uid(),
          role: 'assistant',
          content: msgText,
          suggestedTasks: tasks,
          addedTaskIds: [],
          createdAt: Date.now(),
        }
        persist([...withUser, assistantMsg])
      } catch {
        persist([
          ...withUser,
          {
            id: uid(),
            role: 'assistant',
            content: "Sorry, I couldn't connect. Please try again.",
            suggestedTasks: [],
            addedTaskIds: [],
            createdAt: Date.now(),
          },
        ])
      } finally {
        setLoading(false)
      }
    },
    [messages, persist],
  )

  const markTasksAdded = useCallback(
    (messageId: string, suggestedIds: string[]) => {
      setMessages(prev => {
        const updated = prev.map(m =>
          m.id === messageId
            ? { ...m, addedTaskIds: [...(m.addedTaskIds ?? []), ...suggestedIds] }
            : m,
        )
        saveConversation(updated)
        return updated
      })
    },
    [],
  )

  return { messages, loading, sendMessage, markTasksAdded }
}
