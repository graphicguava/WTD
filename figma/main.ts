// Figma plugin main thread — minimal. All app logic lives in the UI iframe;
// this opens it, persists tasks in figma.clientStorage (the iframe's own
// localStorage doesn't survive plugin restarts), and handles close requests.
// NOTE: clientStorage requires the manifest to have a stable "id" — without
// one, every getAsync/setAsync rejects.

const TASKS_KEY = 'wtd-tasks'

figma.showUI(__html__, { width: 480, height: 600, themeColors: true })

figma.ui.onmessage = (msg: { type?: string; tasks?: unknown }) => {
  if (msg?.type === 'load-tasks') {
    // UI requests tasks once its listener is mounted — replying (rather than
    // pushing on open) avoids racing the iframe load.
    figma.clientStorage
      .getAsync(TASKS_KEY)
      .then(tasks => figma.ui.postMessage({ type: 'init-tasks', tasks: tasks ?? [] }))
      .catch(() => figma.ui.postMessage({ type: 'init-tasks', tasks: [] }))
  }

  if (msg?.type === 'save-tasks' && Array.isArray(msg.tasks)) {
    figma.clientStorage.setAsync(TASKS_KEY, msg.tasks).catch(() => {
      // storage failure — UI keeps its in-memory copy for the session
    })
  }

  if (msg?.type === 'close') {
    figma.closePlugin()
  }
}
