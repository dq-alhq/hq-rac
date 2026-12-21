'use client'

import type { ComponentProps } from 'react'

import { cn } from 'cn'
import { Keyboard } from 'react-aria-components/Keyboard'

const Kbd = ({ className, ...props }: ComponentProps<typeof Keyboard>) => (
  <Keyboard
    className={cn(
      "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
      className,
    )}
    data-slot='kbd'
    {...props}
  />
)

const KbdGroup = ({ className, ...props }: ComponentProps<'div'>) => (
  <kbd className={cn('inline-flex items-center gap-0.5', className)} data-slot='kbd-group' {...props} />
)

Kbd.Group = KbdGroup
KbdGroup.Item = Kbd

export { Kbd, KbdGroup }
