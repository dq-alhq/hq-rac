'use client'

import { cn } from 'cn'
import { Children, type ComponentProps } from 'react'
import { Button, type ButtonProps } from 'react-aria-components'
import {
  Tooltip as AriaTooltip,
  type TooltipProps as AriaTooltipProps,
  Focusable,
  OverlayArrow,
  TooltipTrigger as AriaTooltipTrigger,
} from 'react-aria-components/Tooltip'

function Tooltip(props: ComponentProps<typeof AriaTooltipTrigger>) {
  const [trigger, tooltip] = Children.toArray(props.children)
  return (
    <AriaTooltipTrigger delay={props.delay ?? 0} {...props}>
      <Focusable>{trigger as React.ComponentProps<typeof Focusable>['children']}</Focusable>
      {tooltip}
    </AriaTooltipTrigger>
  )
}

function TooltipTrigger(props: ButtonProps) {
  return <Button {...props} />
}

function TooltipContent({ children, ...props }: AriaTooltipProps) {
  return (
    <AriaTooltip
      {...props}
      offset={4}
      className={cn(
        'placement-left:slide-in-from-right-2 placement-right:slide-in-from-left-2 placement-top:slide-in-from-bottom-2 placement-bottom:slide-in-from-top-2 z-50 inline-flex w-fit max-w-xs origin-(--trigger-anchor-point) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:zoom-out-95 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm',
        props.className,
      )}
      data-slot='tooltip-content'
    >
      {(values) => (
        <>
          <OverlayArrow
            className='z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-xs bg-foreground fill-foreground'
            style={({ placement, defaultStyle }) => ({
              ...defaultStyle,
              rotate: '0deg',
              translate: '0 0',
              transform:
                placement === 'bottom'
                  ? 'translate(-50%, calc(50% + 2px)) rotate(45deg)'
                  : placement === 'top'
                    ? 'translate(-50%, calc(-50% - 2px)) rotate(45deg)'
                    : placement === 'left'
                      ? 'translate(calc(-50% - 2px), -50%) rotate(45deg)'
                      : 'translate(calc(50% + 2px), -50%) rotate(45deg)',
            })}
          />
          {typeof children === 'function' ? children(values) : children}
        </>
      )}
    </AriaTooltip>
  )
}

Tooltip.Content = TooltipContent
Tooltip.Trigger = TooltipTrigger

export { Tooltip, TooltipContent, TooltipTrigger }
