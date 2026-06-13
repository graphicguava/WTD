export interface Task {
  id: string
  label: string
  done: boolean
  doneAt?: number
  createdAt: number
}

export interface SuggestedTask {
  id: string
  label: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  suggestedTasks?: SuggestedTask[]
  addedTaskIds?: string[]
  createdAt: number
}
