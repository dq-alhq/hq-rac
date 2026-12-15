'use client'

import { IconChevronRight } from '@tabler/icons-react'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components'
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
  type BreadcrumbProps,
  type BreadcrumbsProps,
  type LinkProps,
} from 'react-aria-components/Breadcrumbs'

import { Link } from './link'

function Breadcrumbs<T>(props: BreadcrumbsProps<T>) {
  return <AriaBreadcrumbs {...props} className={cn('flex gap-1', props.className)} />
}

function Breadcrumb(props: BreadcrumbProps & Omit<LinkProps, 'className'>) {
  return (
    <AriaBreadcrumb
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          "flex cursor-default items-center gap-1 has-[button]:p-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 **:[button]:-mx-1 has-[button]:[span]:p-0",
          className,
        ),
      )}
    >
      {({ isCurrent }) => (
        <>
          <Link
            className={
              isCurrent ? 'text-foreground' : 'text-muted-foreground hover:text-foreground data-pressed:text-foreground'
            }
            {...props}
          />
          {!isCurrent && <IconChevronRight className='text-muted-foreground' />}
        </>
      )}
    </AriaBreadcrumb>
  )
}

Breadcrumbs.Item = Breadcrumb

export { Breadcrumbs, Breadcrumb }
