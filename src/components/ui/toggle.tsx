'use client'

import { cva } from 'class-variance-authority'
import { createContext, use } from 'react'
import { ToolbarContext, useSlottedContext } from 'react-aria-components'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { ToggleButton as AriaToggleButton, type ToggleButtonProps } from 'react-aria-components/ToggleButton'
import {
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps,
  type Key,
} from 'react-aria-components/ToggleButtonGroup'

type Size = 'md' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'

const ToggleGroupContext = createContext<{
  size?: Size
}>({
  size: 'md',
})

const toggleGroupStyles = cva('group/toggle-group flex gap-0', {
  variants: {
    orientation: {
      horizontal:
        'flex-row *:data-[slot=control]:rounded-none *:data-[slot=control]:not-first:border-s-0 *:data-[slot=control]:first:rounded-s-lg *:data-[slot=control]:last:rounded-e-lg in-data-[slot=toolbar]:*:data-[slot=control]:first:rounded-s-md in-data-[slot=toolbar]:*:data-[slot=control]:last:rounded-e-md',
      vertical:
        'flex-col *:data-[slot=control]:rounded-none *:data-[slot=control]:not-first:border-t-0 *:data-[slot=control]:first:rounded-t-lg *:data-[slot=control]:last:rounded-b-lg in-data-[slot=toolbar]:*:data-[slot=control]:first:rounded-t-md in-data-[slot=toolbar]:*:data-[slot=control]:last:rounded-b-md',
    },
  },
})

function ToggleGroup(props: ToggleButtonGroupProps & { size?: Size }) {
  const { orientation } = useSlottedContext(ToolbarContext)!
  return (
    <ToggleGroupContext.Provider value={{ size: props.size }}>
      <AriaToggleButtonGroup
        {...props}
        className={composeRenderProps(props.className, (className, renderProps) =>
          toggleGroupStyles({ ...renderProps, orientation: props.orientation ?? orientation, className }),
        )}
      />
    </ToggleGroupContext.Provider>
  )
}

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

function Toggle(props: ToggleButtonProps & { size?: Size }) {
  const context = use(ToggleGroupContext)
  return (
    <AriaToggleButton
      {...props}
      data-slot='control'
      className={composeRenderProps(props.className, (className, renderProps) =>
        toggleStyles({ ...renderProps, size: props?.size || context?.size || 'md', className }),
      )}
    />
  )
}

ToggleGroup.Item = Toggle
Toggle.Group = ToggleGroup

export { Toggle, ToggleGroup }
export type { Key }
