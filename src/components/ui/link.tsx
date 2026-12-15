'use client'

import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { Link as AriaLink, type LinkProps } from 'react-aria-components/Link'

export function Link(props: LinkProps) {
  return (
    <AriaLink
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'cursor-pointer rounded-xs [-webkit-tap-highlight-color:transparent] disabled:cursor-default forced-colors:disabled:text-[GrayText]',
          className,
        ),
      )}
    />
  )
}

export type { LinkProps }
