import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { SendHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Message, SuggestedTask } from '@/types'

// ── Suggestion card ────────────────────────────────────────────────────────

interface SuggestionCardProps {
  message: Message
  onAddTasks: (messageId: string, tasks: SuggestedTask[]) => void
}

function SuggestionCard({ message, onAddTasks }: SuggestionCardProps) {
  const tasks = message.suggestedTasks ?? []
  const addedIds = new Set(message.addedTaskIds ?? [])

  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(tasks.filter(t => !addedIds.has(t.id)).map(t => t.id)),
  )

  if (tasks.length === 0) return null

  const allAdded = tasks.every(t => addedIds.has(t.id))
  const pendingTasks = tasks.filter(t => !addedIds.has(t.id))

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const handleAdd = () => {
    const toAdd = pendingTasks.filter(t => selected.has(t.id))
    if (toAdd.length === 0) return
    onAddTasks(message.id, toAdd)
    setSelected(new Set())
  }

  return (
    <Card className="mt-2 border-border bg-surface">
      <CardContent className="p-3 flex flex-col gap-2">
        <p className="text-label-sm text-muted-foreground uppercase tracking-wide">
          Suggested tasks
        </p>

        <ul className="flex flex-col gap-2">
          {tasks.map(task => {
            const isAdded = addedIds.has(task.id)
            return (
              <li key={task.id} className="flex items-center gap-2.5">
                <Checkbox
                  id={`suggestion-${message.id}-${task.id}`}
                  checked={isAdded || selected.has(task.id)}
                  disabled={isAdded}
                  onCheckedChange={() => !isAdded && toggle(task.id)}
                  className={cn(isAdded && 'opacity-40')}
                />
                <label
                  htmlFor={`suggestion-${message.id}-${task.id}`}
                  className={cn(
                    'text-body-sm cursor-pointer',
                    isAdded
                      ? 'line-through text-muted-foreground'
                      : 'text-foreground',
                  )}
                >
                  {task.label}
                </label>
              </li>
            )
          })}
        </ul>

        <div className="flex justify-end mt-1">
          {allAdded ? (
            <span className="text-label-sm text-muted-foreground">All added ✓</span>
          ) : (
            <Button
              size="sm"
              onClick={handleAdd}
              disabled={[...selected].filter(id => !addedIds.has(id)).length === 0}
            >
              Add to List
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// ── Typing indicator ───────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex gap-1 py-3">
      {[0, 150, 300].map(delay => (
        <div
          key={delay}
          className="size-2 rounded-full bg-muted-foreground animate-bounce"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  )
}

// ── Main view ──────────────────────────────────────────────────────────────

interface ProblemsViewProps {
  messages: Message[]
  loading: boolean
  onSend: (text: string) => Promise<void>
  onAddTasks: (messageId: string, tasks: SuggestedTask[]) => void
}

export function ProblemsView({ messages, loading, onSend, onAddTasks }: ProblemsViewProps) {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    await onSend(text)
    inputRef.current?.focus()
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* scrollable chat thread */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
        {messages.length === 0 && !loading && (
          <p className="text-body-sm text-muted-foreground text-center py-12">
            Tell me what's on your mind — I'll help you turn it into tasks.
          </p>
        )}

        {messages.map(msg => (
          <div key={msg.id}>
            {msg.role === 'user' ? (
              /* user bubble — right aligned */
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-sm px-4 py-2.5 max-w-[80%] text-body-md leading-snug">
                  {msg.content}
                </div>
              </div>
            ) : (
              /* assistant — full width, no bubble */
              <div>
                <p className="text-body-md text-foreground leading-relaxed">{msg.content}</p>
                {(msg.suggestedTasks?.length ?? 0) > 0 && (
                  <SuggestionCard message={msg} onAddTasks={onAddTasks} />
                )}
              </div>
            )}
          </div>
        ))}

        {loading && <TypingIndicator />}

        <div ref={bottomRef} />
      </div>

      {/* pinned chat input */}
      <div className="shrink-0 border-t border-border bg-background px-4 py-3 flex gap-2 items-end">
        <Textarea
          ref={inputRef}
          placeholder="What's on your mind?"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              void handleSend()
            }
          }}
          disabled={loading}
          className="flex-1"
        />
        <Button
          size="icon"
          onClick={() => void handleSend()}
          disabled={!input.trim() || loading}
          aria-label="Send"
        >
          <SendHorizontal className="size-4" />
        </Button>
      </div>
    </div>
  )
}
