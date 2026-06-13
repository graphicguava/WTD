import * as React from "react"

import { cn } from "@/lib/utils"

// Auto-growing textarea: starts at one line and expands with its content up
// to max-h, then scrolls. Styling mirrors ui/input.tsx.
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, value, ...props }, ref) => {
  const innerRef = React.useRef<HTMLTextAreaElement>(null)
  React.useImperativeHandle(ref, () => innerRef.current!)

  React.useLayoutEffect(() => {
    const el = innerRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  return (
    <textarea
      rows={1}
      value={value}
      className={cn(
        "flex w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 text-base leading-snug shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "max-h-28 overflow-y-auto",
        className
      )}
      ref={innerRef}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
