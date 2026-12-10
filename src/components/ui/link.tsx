'use client'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { Link as AriaLink, type LinkProps } from 'react-aria-components/Link'
import { tv } from 'tailwind-variants'

import { focusRing } from './utils'

const styles = tv({
  extend: focusRing,
  base: 'cursor-pointer rounded-xs transition [-webkit-tap-highlight-color:transparent] disabled:cursor-default forced-colors:disabled:text-[GrayText]',
})

export function Link(props: LinkProps) {
  return (
    <AriaLink
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) => styles({ ...renderProps, className }))}
    />
  )
}
