'use client'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { type DropZoneProps, DropZone as RACDropZone, Text } from 'react-aria-components/DropZone'
import { tv } from 'tailwind-variants'

const dropZone = tv({
  base: 'flex min-h-24 items-center justify-center rounded-lg border border-dashed p-6 text-center text-sm text-balance transition',
  variants: {
    isFocusVisible: {
      true: 'outline-2 -outline-offset-1 outline-ring/50 forced-colors:outline-[Highlight]',
    },
    isDropTarget: {
      true: 'bg-accent/10 outline-2 -outline-offset-1 outline-ring/50 forced-colors:outline-[Highlight]',
    },
  },
})

export function DropZone(props: DropZoneProps) {
  return (
    <RACDropZone
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        dropZone({ ...renderProps, className }),
      )}
    />
  )
}

export { Text }
