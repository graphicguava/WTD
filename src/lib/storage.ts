import type { Task, Message } from '@/types'

const TASKS_KEY = 'wtd-tasks'
const CONV_KEY = 'wtd-conversation'
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

// localStorage can be unavailable in sandboxed contexts — notably the Figma
// plugin iframe (null origin), where even touching the global may throw.
// Fall back to an in-memory store so the app keeps working for the session.
const memory = new Map<string, string>()

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return memory.get(key) ?? null
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    memory.set(key, value)
  }
}

export function loadTasks(): Task[] {
  try {
    return JSON.parse(read(TASKS_KEY) ?? '[]') as Task[]
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  write(TASKS_KEY, JSON.stringify(tasks))
}

export function loadConversation(): Message[] {
  try {
    const all = JSON.parse(read(CONV_KEY) ?? '[]') as Message[]
    const cutoff = Date.now() - THIRTY_DAYS_MS
    return all.filter(m => m.createdAt > cutoff)
  } catch {
    return []
  }
}

export function saveConversation(messages: Message[]): void {
  write(CONV_KEY, JSON.stringify(messages))
}
