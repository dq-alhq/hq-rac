'use client'

import { cva } from 'class-variance-authority'
import { Separator as AriaSeparator, type SeparatorProps } from 'react-aria-components/Separator'

const separatorStyles = cva('border-none bg-border forced-colors:bg-[ButtonBorder]', {
  variants: {
    orientation: {
      horizontal: 'h-px w-full',
      vertical: 'h-full min-h-8 w-px',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

export function Separator(props: SeparatorProps) {
  return (
    <AriaSeparator
      {...props}
      className={separatorStyles({ orientation: props.orientation, className: props.className })}
    />
  )
}
