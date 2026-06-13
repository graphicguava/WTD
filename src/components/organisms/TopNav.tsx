import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type View = 'tasks' | 'problems'

interface TopNavProps {
  view: View
  onViewChange: (v: View) => void
}

export function TopNav({ view, onViewChange }: TopNavProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-background sticky top-0 z-10 shrink-0">
      <span className="text-title font-semibold text-foreground tracking-tight">WTD</span>

      <div className="flex gap-0.5 bg-muted rounded-md p-1">
        {(['tasks', 'problems'] as const).map(v => (
          <Button
            key={v}
            size="sm"
            onClick={() => onViewChange(v)}
            className={cn(
              'h-7 px-3 text-label-sm capitalize rounded-sm transition-all',
              view === v
                ? 'bg-background text-foreground shadow-sm hover:bg-background'
                : 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-transparent shadow-none',
            )}
          >
            {v}
          </Button>
        ))}
      </div>
    </header>
  )
}
