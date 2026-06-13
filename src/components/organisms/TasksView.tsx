import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Trash2, Share2, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'

interface TasksViewProps {
  tasks: Task[]
  onAdd: (label: string) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

function TaskRow({
  task,
  onToggle,
  onDelete,
}: {
  task: Task
  onToggle: () => void
  onDelete: () => void
}) {
  return (
    <li className="flex items-center gap-3 group py-0.5">
      <Checkbox
        id={task.id}
        checked={task.done}
        onCheckedChange={onToggle}
        className="shrink-0"
      />
      <label
        htmlFor={task.id}
        className={cn(
          'flex-1 min-w-0 text-body-md text-foreground cursor-pointer truncate',
          task.done && 'line-through text-muted-foreground',
        )}
      >
        {task.label}
      </label>
      <Button
        variant="ghost"
        size="icon"
        onClick={onDelete}
        className="size-7 shrink-0 text-muted-foreground hover:text-red hover:bg-red-light opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
        aria-label="Delete task"
      >
        <Trash2 className="size-4" />
      </Button>
    </li>
  )
}

export function TasksView({ tasks, onAdd, onToggle, onDelete }: TasksViewProps) {
  const [input, setInput] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const active = tasks.filter(t => !t.done)
  const done = tasks.filter(t => t.done)

  const handleAdd = () => {
    if (!input.trim()) return
    onAdd(input.trim())
    setInput('')
    inputRef.current?.focus()
  }

  const handleShare = async () => {
    const text = active.map(t => `• ${t.label}`).join('\n')
    if (!text) return

    try {
      if (navigator.share) {
        await navigator.share({ title: 'My Tasks', text })
      } else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // user cancelled share or clipboard unavailable — silently ignore
    }
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* scrollable list */}
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-2">
        {/* share row */}
        <div className="flex justify-end mb-3 min-h-[28px]">
          {active.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="h-7 px-2 text-muted-foreground hover:text-foreground gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="size-3.5" />
                  <span className="text-label-sm">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="size-3.5" />
                  <span className="text-label-sm">Share</span>
                </>
              )}
            </Button>
          )}
        </div>

        {/* active tasks */}
        {active.length === 0 && done.length === 0 ? (
          <p className="text-body-sm text-muted-foreground text-center py-12">
            No tasks yet. Add one below.
          </p>
        ) : (
          <ul className="flex flex-col gap-1">
            {active.map(task => (
              <TaskRow
                key={task.id}
                task={task}
                onToggle={() => onToggle(task.id)}
                onDelete={() => onDelete(task.id)}
              />
            ))}
          </ul>
        )}

        {/* done section */}
        {done.length > 0 && (
          <>
            <div className="flex items-center gap-3 my-4">
              <Separator className="flex-1" />
              <span className="text-label-sm text-muted-foreground shrink-0">Done</span>
              <Separator className="flex-1" />
            </div>
            <ul className="flex flex-col gap-1">
              {done.map(task => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={() => onToggle(task.id)}
                  onDelete={() => onDelete(task.id)}
                />
              ))}
            </ul>
          </>
        )}
      </div>

      {/* pinned add-task bar */}
      <div className="shrink-0 border-t border-border bg-background px-4 py-3 flex gap-2 items-end">
        <Textarea
          ref={inputRef}
          placeholder="Add a task…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleAdd()
            }
          }}
          className="flex-1"
        />
        <Button size="icon" onClick={handleAdd} disabled={!input.trim()} aria-label="Add task">
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  )
}
