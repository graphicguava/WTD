import type { Task } from '@/types'

// True only in the Figma plugin bundle (built with `vite --mode figma`); the
// web build compiles this to false and drops the bridge code paths.
export const isFigmaPlugin = import.meta.env.MODE === 'figma'

// Ask the plugin main thread (figma.clientStorage) for the stored tasks.
// Resolves null if no reply arrives — caller keeps its fallback state.
export function loadTasksFromFigma(timeoutMs = 3000): Promise<Task[] | null> {
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      window.removeEventListener('message', onMessage)
      resolve(null)
    }, timeoutMs)

    function onMessage(e: MessageEvent) {
      const msg = (e.data as { pluginMessage?: { type?: string; tasks?: unknown } })?.pluginMessage
      if (msg?.type === 'init-tasks') {
        clearTimeout(timer)
        window.removeEventListener('message', onMessage)
        resolve(Array.isArray(msg.tasks) ? (msg.tasks as Task[]) : [])
      }
    }

    window.addEventListener('message', onMessage)
    parent.postMessage({ pluginMessage: { type: 'load-tasks' } }, '*')
  })
}

export function saveTasksToFigma(tasks: Task[]): void {
  parent.postMessage({ pluginMessage: { type: 'save-tasks', tasks } }, '*')
}
