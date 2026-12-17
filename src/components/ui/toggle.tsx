'use client'

import { cva } from 'class-variance-authority'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { ToggleButton as AriaToggleButton, type ToggleButtonProps } from 'react-aria-components/ToggleButton'
import {
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps,
  type Key,
} from 'react-aria-components/ToggleButtonGroup'

const toggleStyles = cva(
  "relative box-border inline-flex cursor-default items-center justify-center rounded-lg border text-center text-sm outline-hidden transition forced-color-adjust-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50 data-pressed:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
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
      isSelected: {
        false:
          'border-border bg-background/80 hover:bg-muted hover:text-foreground data-pressed:bg-accent/20 supports-backdrop-filter:backdrop-blur-xs dark:border-input dark:bg-input/30 dark:hover:bg-input/50 dark:data-pressed:bg-accent/30 forced-colors:bg-[ButtonFace]! forced-colors:text-[ButtonText]!',
        true: 'border-ring bg-accent text-accent-foreground hover:bg-accent/80 data-pressed:bg-accent/90 forced-colors:bg-[Highlight]! forced-colors:text-[HighlightText]!',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:bg-[ButtonFace]! forced-colors:text-[GrayText]!',
      },
    },
  },
)

function Toggle(
  props: ToggleButtonProps & { size?: 'md' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg' },
) {
  return (
    <AriaToggleButton
      {...props}
      data-slot='control'
      className={composeRenderProps(props.className, (className, renderProps) =>
        toggleStyles({ ...renderProps, size: props.size ?? 'md', className }),
      )}
    />
  )
}

const toggleGroupStyles = cva('group/toggle-group flex gap-0', {
  variants: {
    orientation: {
      horizontal:
        'flex-row **:data-[slot=control]:rounded-none **:data-[slot=control]:not-first:border-l-0 **:data-[slot=control]:first:rounded-l-lg **:data-[slot=control]:last:rounded-r-lg',
      vertical: 'flex-col',
    },
  },
})

function ToggleGroup(props: ToggleButtonGroupProps) {
  return (
    <AriaToggleButtonGroup
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        toggleGroupStyles({ ...renderProps, className }),
      )}
    />
  )
}

ToggleGroup.Item = Toggle

export { Toggle, ToggleGroup }
export type { Key }
