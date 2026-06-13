import { type VariantProps, cva } from 'class-variance-authority'
import { Check } from 'lucide-react'
import clsx from 'clsx'
import {
  type InputHTMLAttributes,
  type ReactNode,
  forwardRef,
  useId,
} from 'react'

const rootVariants = cva(
  'group inline-flex cursor-pointer select-none items-center gap-2',
  {
    variants: {
      disabled: {
        true: 'cursor-not-allowed',
        false: '',
      },
    },
    defaultVariants: { disabled: false },
  },
)

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> &
  VariantProps<typeof rootVariants> & {
    label?: ReactNode
    /** When false, the native label text is omitted; use `aria-label` or pass `label` for a string `aria-label`. */
    showLabel?: boolean
  }

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      className,
      label = 'Text',
      showLabel = true,
      disabled = false,
      id: idProp,
      'aria-label': ariaLabelProp,
      ...inputProps
    },
    ref,
  ) {
    const uid = useId()
    const id = idProp ?? uid

    const ariaLabel =
      ariaLabelProp ??
      (!showLabel && typeof label === 'string' ? label : undefined)

    return (
      <label
        className={clsx(rootVariants({ disabled: !!disabled }), className)}
        htmlFor={id}
      >
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="peer sr-only"
          disabled={disabled}
          aria-label={ariaLabel}
          {...inputProps}
        />
        <span
          className={clsx(
            'relative inline-flex size-6 shrink-0 items-center justify-center rounded-sm border border-solid text-transparent transition-colors',
            'border-accent bg-transparent',
            'peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white',
            'peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
            'peer-disabled:border-border peer-disabled:bg-transparent peer-disabled:text-transparent',
            'peer-disabled:peer-checked:border-surface-muted peer-disabled:peer-checked:bg-surface-muted peer-disabled:peer-checked:text-white',
          )}
          aria-hidden
        >
          <Check
            className="pointer-events-none size-[15px]"
            strokeWidth={2.5}
            aria-hidden
          />
        </span>
        {showLabel && (
          <span
            className={clsx(
              'text-body-md text-foreground whitespace-nowrap',
              'peer-disabled:text-muted-foreground',
            )}
          >
            {label}
          </span>
        )}
      </label>
    )
  },
)
