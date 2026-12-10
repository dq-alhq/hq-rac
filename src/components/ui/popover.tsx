'use client'
import React from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  OverlayArrow,
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
  type DialogTriggerProps,
  DialogTrigger,
} from 'react-aria-components/Popover'
import { tv } from 'tailwind-variants'

const Popover = (props: DialogTriggerProps) => <DialogTrigger {...props} />

export interface PopoverContentProps extends Omit<AriaPopoverProps, 'children'> {
  showArrow?: boolean
  children: React.ReactNode
}

const popoverStyles = tv({
  base: 'grid grid-rows-[auto_1fr] overflow-clip rounded-lg border border-border bg-popover bg-clip-padding text-popover-foreground shadow-2xl outline-0 duration-100 forced-colors:bg-[Canvas]',
  variants: {
    isEntering: {
      true: 'animate-in zoom-in-95 fade-in placement-left:slide-in-from-right-2 placement-right:slide-in-from-left-2 placement-top:slide-in-from-bottom-2 placement-bottom:slide-in-from-top-2',
    },
    isExiting: {
      true: 'animate-out zoom-out-95 fade-out placement-left:slide-out-to-right-2 placement-right:slide-out-to-left-2 placement-top:slide-out-to-bottom-2 placement-bottom:slide-out-to-top-2',
    },
  },
})

function PopoverContent({ children, showArrow, className, ...props }: PopoverContentProps) {
  const offset = showArrow ? 12 : 8
  return (
    <AriaPopover
      offset={offset}
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        popoverStyles({ ...renderProps, className }),
      )}
    >
      {showArrow && (
        <OverlayArrow className='group'>
          <svg
            width={12}
            height={12}
            viewBox='0 0 12 12'
            className='block fill-popover stroke-border stroke-1 group-placement-left:-rotate-90 group-placement-right:rotate-90 group-placement-bottom:rotate-180 forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]'
          >
            <path d='M0 0 L6 6 L12 0' />
          </svg>
        </OverlayArrow>
      )}
      {children}
    </AriaPopover>
  )
}

Popover.Content = PopoverContent

export { Popover, PopoverContent }
