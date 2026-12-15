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
  "relative box-border inline-flex h-8 cursor-default items-center justify-center gap-2 rounded-lg border px-3.5 text-center text-sm transition forced-color-adjust-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50 data-pressed:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&:has(>svg:only-child)]:aspect-square [&:has(>svg:only-child)]:h-8 [&:has(>svg:only-child)]:px-0",
  {
    variants: {
      isSelected: {
        false:
          'hover:bg-muted data-pressed:bg-accent/20 dark:data-pressed:bg-accent/30 forced-colors:bg-[ButtonFace]! forced-colors:text-[ButtonText]!',
        true: 'border-ring bg-accent text-accent-foreground hover:bg-accent/80 data-pressed:bg-accent/90 forced-colors:bg-[Highlight]! forced-colors:text-[HighlightText]!',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:bg-[ButtonFace]! forced-colors:text-[GrayText]!',
      },
    },
  },
)

function Toggle(props: ToggleButtonProps) {
  return (
    <AriaToggleButton
      {...props}
      data-slot='control'
      className={composeRenderProps(props.className, (className, renderProps) =>
        toggleStyles({ ...renderProps, className }),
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
