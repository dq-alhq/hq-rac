import { cva, type VariantProps } from 'class-variance-authority'

const badgeStyles = cva(
  'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/80',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40',
        success:
          'bg-[oklch(from_var(--primary)_l_0.18_145)] text-primary-foreground hover:bg-[oklch(from_var(--primary)_l_0.18_145)]/80',
        warning:
          'bg-[oklch(from_var(--primary)_0.769_0.188_70)] text-primary-foreground hover:bg-[oklch(from_var(--primary)_0.769_0.188_70)]/80 dark:bg-[oklch(from_var(--primary)_0.8_0.2_60)]/70 dark:hover:bg-[oklch(from_var(--primary)_0.8_0.2_60)]/80',
        info: 'bg-[oklch(from_var(--primary)_0.627_0.20_304)] text-primary-foreground hover:bg-[oklch(from_var(--primary)_0.627_0.20_304)]/80',
        outline: 'border-border text-foreground hover:bg-muted hover:text-muted-foreground',
        ghost: 'hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

function Badge({
  className,
  variant = 'primary',
  render,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeStyles> & {
    render?: (props: React.HTMLAttributes<HTMLElement>) => React.ReactNode
  }) {
  if (render) {
    const renderProps = {
      'data-slot': 'badge',
      'data-variant': variant,
      className: badgeStyles({ variant, className }),
      ...props,
    }
    return render(renderProps)
  }
  return <span data-slot='badge' data-variant={variant} className={badgeStyles({ variant, className })} {...props} />
}

export { Badge, badgeStyles }
