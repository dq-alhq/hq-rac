'use client'

import { IconLoader2 } from '@tabler/icons-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Button as AriaButton, type ButtonProps } from 'react-aria-components/Button'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'

import { Link, type LinkProps } from './link'

const buttonStyles = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border text-sm font-medium whitespace-nowrap outline-hidden transition-all select-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-data-invalid:ring-destructive data-invalid:ring-destructive data-pressed:translate-y-px forced-colors:outline-[Highlight] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: 'border-primary bg-primary text-primary-foreground hover:bg-primary/80',
        secondary:
          'border-secondary bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]',
        destructive:
          'border-destructive/10 bg-destructive/10 text-destructive hover:bg-destructive/20 supports-backdrop-filter:backdrop-blur-xs dark:border-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30',
        success:
          'border-[oklch(from_var(--primary)_l_0.5_145)] bg-[oklch(from_var(--primary)_l_0.5_145)] text-primary-foreground hover:bg-[oklch(from_var(--primary)_l_0.5_145)]/80',
        warning:
          'border-[oklch(from_var(--primary)_l_1_100)]/80 bg-[oklch(from_var(--primary)_l_1_100)] text-primary-foreground hover:bg-[oklch(from_var(--primary)_l_1_100)]/80 dark:border-[oklch(from_var(--primary)_l_1_100)]/70 dark:bg-[oklch(from_var(--primary)_l_1_100)]/70 dark:hover:bg-[oklch(from_var(--primary)_l_1_100)]/80',
        info: 'border-[oklch(from_var(--primary)_l_0.4_304)] bg-[oklch(from_var(--primary)_l_0.4_304)] text-primary-foreground hover:bg-[oklch(from_var(--primary)_l_0.4_304)]/80',
        outline:
          'border-border bg-background/80 hover:bg-muted hover:text-foreground supports-backdrop-filter:backdrop-blur-xs dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
        ghost:
          'border-transparent hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50',
        link: 'border-transparent text-primary underline-offset-4 hover:underline',
      },
      size: {
        md: "h-8 gap-1.5 px-2.5 [&_svg:not([class*='size-'])]:size-4",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=toolbar]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=toolbar]:rounded-lg [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 [&_svg:not([class*='size-'])]:size-4.5",
        icon: "size-8 [&_svg:not([class*='size-'])]:size-4",
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=toolbar]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=toolbar]:rounded-lg [&_svg:not([class*='size-'])]:size-3.5",
        'icon-lg': "size-9 [&_svg:not([class*='size-'])]:size-4.5",
      },
      isPending: {
        true: "pointer-events-none opacity-50 [&_svg:not([data-slot='loader'])]:hidden",
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

const Button = (props: ButtonProps & VariantProps<typeof buttonStyles> & { ref?: React.Ref<HTMLButtonElement> }) => (
  <AriaButton
    {...props}
    data-slot='control'
    className={composeRenderProps(props.className, (className, renderProps) =>
      cn(buttonStyles({ ...renderProps, variant: props.variant, size: props.size }), className),
    )}
  >
    {composeRenderProps(props.children, (children, { isPending }) => (
      <>
        {isPending && <IconLoader2 className='animate-spin' data-slot='loader' />}
        {children}
      </>
    ))}
  </AriaButton>
)

const LinkButton = (props: LinkProps & VariantProps<typeof buttonStyles>) => (
  <Link
    {...props}
    className={composeRenderProps(props.className, (className, renderProps) =>
      cn(buttonStyles({ ...renderProps, variant: props.variant, size: props.size }), className),
    )}
  />
)

export { Button, LinkButton, buttonStyles }
