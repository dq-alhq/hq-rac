'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { type ComponentProps } from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { Heading } from 'react-aria-components/Dialog'
import {
  OverlayArrow,
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
  type DialogTriggerProps,
  DialogTrigger,
} from 'react-aria-components/Popover'

const Popover = (props: DialogTriggerProps) => <DialogTrigger {...props} />

export interface PopoverContentProps extends AriaPopoverProps {
  showArrow?: boolean
}

const popoverStyles = cva(
  'group/popover rounded-lg border border-border bg-popover text-popover-foreground shadow-sm outline-0 duration-100 forced-colors:bg-[Canvas]',
  {
    variants: {
      isEntering: {
        true: 'animate-in zoom-in-95 fade-in data-[placement=bottom]:slide-in-from-top-2 data-[placement=left]:slide-in-from-right-2 data-[placement=right]:slide-in-from-left-2 data-[placement=top]:slide-in-from-bottom-2',
      },
      isExiting: {
        true: 'animate-out zoom-out-95 fade-out data-[placement=bottom]:slide-out-to-top-2 data-[placement=left]:slide-out-to-right-2 data-[placement=right]:slide-out-to-left-2 data-[placement=top]:slide-out-to-bottom-2',
      },
    },
  },
)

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
      {(values) => (
        <>
          {showArrow && (
            <OverlayArrow className='group'>
              <svg
                width={12}
                height={12}
                viewBox='0 0 12 12'
                className='block fill-popover stroke-border group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90 forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]'
              >
                <path d='M0 0 L6 6 L12 0' />
              </svg>
            </OverlayArrow>
          )}
          <div
            data-slot='popover-inner'
            className='flex max-h-[inherit] flex-col gap-[inherit] overflow-y-auto has-[[slot=popover-header]]:p-4'
          >
            {typeof children === 'function' ? children(values) : children}
          </div>
        </>
      )}
    </AriaPopover>
  )
}

const PopoverHeader = (props: ComponentProps<'div'>) => (
  <div
    className={cn('flex flex-col gap-0.5 text-sm not-last:mb-4', props.className)}
    slot='popover-header'
    {...props}
  />
)

const PopoverTitle = (props: ComponentProps<typeof Heading>) => (
  <Heading className={cn('font-medium', props.className)} data-slot='popover-title' {...props} />
)

const PopoverDescription = (props: ComponentProps<'p'>) => (
  <p className={cn('text-xs text-muted-foreground', props.className)} data-slot='popover-description' {...props} />
)

Popover.Content = PopoverContent
Popover.Header = PopoverHeader
Popover.Title = PopoverTitle
Popover.Description = PopoverDescription

export { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription }
