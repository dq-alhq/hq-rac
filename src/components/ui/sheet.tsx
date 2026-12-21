'use client'

import type { ComponentProps, ComponentPropsWithRef } from 'react'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { Heading, type DialogProps } from 'react-aria-components/Dialog'
import {
  Sheet as AriaSheet,
  SheetBackdrop,
  SheetContent as AriaSheetContent,
  SheetOverlay,
  SheetTrigger,
  type SheetOverlayProps,
  type SheetTriggerProps,
} from 'react-aria-components/Sheet'

const Sheet = (props: SheetTriggerProps) => (
  <>
    <style>{`@keyframes sheet-backdrop { from { opacity: 0; } to { opacity: 1; } } @keyframes sheet-scale-back { to { transform: translate( var(--sheet-stack-x, 0px), var(--sheet-stack-y, 0px) ) scale(0.95); } }`}</style>
    <SheetTrigger {...props} />
  </>
)

const sheetStyles = cva(
  'relative box-content shrink-0 origin-center overflow-clip border-foreground/20 bg-popover text-popover-foreground shadow-lg transition-transform motion-reduce:transition-none dark:border-border',
  {
    variants: {
      position: {
        top: 'h-full max-h-[40vh] w-full max-w-200 rounded-b-4xl border-b [--sheet-stack-y:3rem]',
        bottom: 'h-full max-h-[60vh] w-full max-w-200 rounded-t-4xl border-t [--sheet-stack-y:-3rem]',
        left: 'h-dvh w-3/4 rounded-r-lg border-r [--sheet-stack-x:4rem] sm:max-w-sm rtl:[--sheet-stack-x:-4rem]',
        right: 'h-dvh w-3/4 rounded-l-lg border-l [--sheet-stack-x:-4rem] sm:max-w-sm rtl:[--sheet-stack-x:4rem]',
        center: 'h-full max-h-[50vh] w-[calc(100%-2rem)] max-w-lg rounded-2xl border [--sheet-stack-y:2rem]',
      },
    },
    defaultVariants: {
      position: 'bottom',
    },
  },
)

export interface SheetProps extends Omit<SheetOverlayProps, 'children'> {
  children?: DialogProps['children']
  overscrollPadding?: boolean
  backdropClassName?: string
}

const SheetContent = ({ children, className, backdropClassName, ...props }: SheetProps) => {
  const { snapPoints } = props
  return (
    <>
      <SheetOverlay {...props} className='group/sheet z-50'>
        <SheetBackdrop
          className={cn(
            "data-[stack-index='0']:bg-black/10 supports-backdrop-filter:data-[stack-index='0']:backdrop-blur-xs motion-reduce:backdrop-blur-none",
            backdropClassName,
          )}
          swipeAnimation='sheet-backdrop'
          swipeAnimationRange={snapPoints ? { start: snapPoints.length - 1 } : undefined}
        />
        <AriaSheet
          overscrollPadding={props.overscrollPadding ?? true}
          stackAnimation='sheet-scale-back'
          data-slot='sheet'
          className={sheetStyles}
        >
          <AriaSheetContent
            className={cn(
              'box-border flex h-full flex-col gap-4 overflow-hidden overscroll-auto p-4 pb-[calc(var(--spacing(6))+var(--sheet-scroll-padding-y))] outline-hidden group-data-expanded/sheet:overflow-auto',
              className,
            )}
          >
            {children}
          </AriaSheetContent>
        </AriaSheet>
      </SheetOverlay>
    </>
  )
}

const SheetHeader = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={cn('flex flex-col gap-2', className)} data-slot='sheet-header' {...props} />
)

const SheetFooter = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={cn(
      'isolate -mx-4 mt-auto -mb-4 flex flex-col-reverse justify-end gap-2 bg-muted/50 p-4 group-not-has-data-[slot=sheet-body]:pt-0 sm:flex-row',
      className,
    )}
    data-slot='sheet-footer'
    {...props}
  />
)

const SheetTitle = ({ className, ...props }: Omit<ComponentProps<typeof Heading>, 'slot'>) => (
  <Heading
    className={cn('text-base leading-none font-medium', className)}
    data-slot='sheet-title'
    slot='title'
    {...props}
  />
)

const SheetDescription = ({ className, ...props }: Omit<ComponentProps<'div'>, 'slot'>) => (
  <p
    className={cn(
      'text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
      className,
    )}
    data-slot='sheet-description'
    {...props}
  />
)

const SheetBody = ({ className, ...props }: ComponentPropsWithRef<'div'>) => (
  <div
    className={cn('isolate -mx-4 -mb-4 flex flex-1 flex-col overflow-auto border-t p-4 will-change-scroll', className)}
    data-slot='sheet-body'
    {...props}
  />
)

Sheet.Content = SheetContent
Sheet.Header = SheetHeader
Sheet.Footer = SheetFooter
Sheet.Title = SheetTitle
Sheet.Description = SheetDescription
Sheet.Body = SheetBody

export { Sheet, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, SheetBody }
