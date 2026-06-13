import { useState, useEffect, useCallback } from 'react'
import type { Task } from '@/types'
import { loadTasks, saveTasks } from '@/lib/storage'
import { uid } from '@/lib/uid'
import { isFigmaPlugin, loadTasksFromFigma, saveTasksToFigma } from '@/lib/figmaBridge'

function todayMidnightMs(): number {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

function msUntilMidnight(): number {
  return todayMidnightMs() + 24 * 60 * 60 * 1000 - Date.now()
}

// purge done tasks from previous days
function purgeOldDone(tasks: Task[]): Task[] {
  const midnight = todayMidnightMs()
  return tasks.filter(t => !(t.done && t.doneAt !== undefined && t.doneAt < midnight))
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => purgeOldDone(loadTasks()))
  // In the Figma plugin, persistence lives in figma.clientStorage on the main
  // thread; hold rendering/saving until the stored tasks arrive so an empty
  // initial state never overwrites them.
  const [ready, setReady] = useState(!isFigmaPlugin)

  useEffect(() => {
    if (!isFigmaPlugin) return
    let cancelled = false
    loadTasksFromFigma().then(stored => {
      if (cancelled) return
      if (stored) setTasks(purgeOldDone(stored))
      setReady(true) // null reply → keep in-memory fallback state
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    saveTasks(tasks) // localStorage / in-memory fallback, kept for the web
    if (isFigmaPlugin) saveTasksToFigma(tasks)
  }, [tasks, ready])

  // auto-clear done tasks each midnight
  useEffect(() => {
    let timerId: ReturnType<typeof setTimeout>

    const schedule = () => {
      timerId = setTimeout(() => {
        setTasks(prev => {
          const updated = prev.filter(t => !t.done)
          saveTasks(updated)
          return updated
        })
        schedule()
      }, msUntilMidnight())
    }

    schedule()
    return () => clearTimeout(timerId)
  }, [])

  const addTask = useCallback((label: string): string => {
    const id = uid()
    setTasks(prev => [
      ...prev,
      { id, label: label.trim(), done: false, createdAt: Date.now() },
    ])
    return id
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, done: !t.done, doneAt: !t.done ? Date.now() : undefined }
          : t,
      ),
    )
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [])

  return { tasks, ready, addTask, toggleTask, deleteTask }
}
