import { useState, useCallback } from 'react'
import { TopNav, type View } from '@/components/organisms/TopNav'
import { TasksView } from '@/components/organisms/TasksView'
import { ProblemsView } from '@/components/organisms/ProblemsView'
import { useTasks } from '@/hooks/useTasks'
import { useConversation } from '@/hooks/useConversation'
import type { SuggestedTask } from '@/types'

export default function App() {
  const [view, setView] = useState<View>('tasks')

  const { tasks, ready, addTask, toggleTask, deleteTask } = useTasks()
  const { messages, loading, sendMessage, markTasksAdded } = useConversation()

  const handleAddSuggestedTasks = useCallback(
    (messageId: string, suggestedTasks: SuggestedTask[]) => {
      suggestedTasks.forEach(t => addTask(t.label))
      markTasksAdded(
        messageId,
        suggestedTasks.map(t => t.id),
      )
    },
    [addTask, markTasksAdded],
  )

  return (
    <div className="flex flex-col h-screen bg-background">
      <TopNav view={view} onViewChange={setView} />

      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {view === 'tasks' ? (
          ready && (
            <TasksView
              tasks={tasks}
              onAdd={addTask}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )
        ) : (
          <ProblemsView
            messages={messages}
            loading={loading}
            onSend={sendMessage}
            onAddTasks={handleAddSuggestedTasks}
          />
        )}
      </main>
    </div>
  )
}
