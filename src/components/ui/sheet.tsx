'use client'
import { type DialogProps } from 'react-aria-components/Dialog'
import {
  Sheet as RACSheet,
  SheetBackdrop,
  SheetContent,
  SheetOverlay,
  type SheetOverlayProps,
} from 'react-aria-components/Sheet'
import { tv } from 'tailwind-variants'

import { cx } from './utils'

// Only the bottom-most sheet in a stack dims the page behind it.
const backdropStyles = tv({
  base: "data-[stack-index='0']:bg-black/40",
})

const sheetStyles = tv({
  // Establish a 3D space (perspective) so stacked sheets can scale backward along the z-axis.
  base: 'z-1 transform-[perspective(1000px)] overflow-clip rounded-4xl border border-black/10 bg-white font-sans text-neutral-700 shadow-2xl outline-hidden will-change-transform dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-300 forced-colors:bg-[Canvas]',
  variants: {
    position: {
      bottom: 'max-h-[calc(100%-32px)] w-[calc(100%-1rem)] max-w-200 origin-[center_-150px]',
      top: 'max-h-[calc(100%-32px)] w-[calc(100%-1rem)] max-w-200 origin-[center_150px]',
      center: 'max-h-[calc(100%-32px)] w-[calc(100%-1rem)] max-w-200 origin-[center_-150px]',
      left: 'h-[calc(100%-1rem)] w-75 origin-[150px_center]',
      right: 'h-[calc(100%-1rem)] w-75 origin-[-150px_center]',
    },
  },
  defaultVariants: {
    position: 'bottom',
  },
})

// Only scroll the inner content once the sheet is fully expanded. At a partial detent a swipe on the
// content chains out to the sheet's scroll container instead, expanding the sheet (like iOS).
const contentStyles = tv({
  base: 'pb-[calc(var(--spacing-6) + var(--sheet-scroll-padding-y))] box-border h-full scrollbar-gutter-stable overflow-hidden overscroll-auto p-6 outline-hidden group-data-expanded/sheet:overflow-auto',
})

export interface SheetProps extends Omit<SheetOverlayProps, 'children'> {
  /** The contents of the sheet. Rendered inside a Dialog. */
  children?: DialogProps['children']
  /**
   * Whether to add padding to the sheet so that it appears to continue outside the viewport.
   *
   * @default true
   */
  overscrollPadding?: boolean
}

export function Sheet({ children, ...props }: SheetProps) {
  let { snapPoints } = props
  return (
    <>
      <style>{`@keyframes sheet-backdrop { from { opacity: 0; } to { opacity: 1; } } @keyframes sheet-scale-back { to { transform: translateZ(-120px); } } `}</style>
      <SheetOverlay {...props} className={cx(props.className, 'group/sheet')}>
        {/* The backdrop fades in as the sheet slides up. When snap points are used, it stays hidden
        until the sheet is dragged past the last snap point. */}
        <SheetBackdrop
          className={backdropStyles()}
          swipeAnimation='sheet-backdrop'
          swipeAnimationRange={snapPoints ? { start: snapPoints.length - 1 } : undefined}
        />
        {/* overscrollPadding makes the sheet appear to continue past the edge of the screen when overscrolled.
        The scaleBack animation scales a parent sheet backward when a child sheet is opened on top of it. */}
        <RACSheet
          overscrollPadding={props.overscrollPadding ?? true}
          stackAnimation='sheet-scale-back'
          className={({ position }) => sheetStyles({ position })}
        >
          <SheetContent className={contentStyles()}>{children}</SheetContent>
        </RACSheet>
      </SheetOverlay>
    </>
  )
}
