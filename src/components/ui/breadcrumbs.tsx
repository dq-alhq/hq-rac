'use client'
import { IconChevronRight } from '@tabler/icons-react'
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
  type BreadcrumbProps,
  type BreadcrumbsProps,
  type LinkProps,
} from 'react-aria-components/Breadcrumbs'
import { twMerge } from 'tailwind-variants'

import { Link } from './link'
import { cx } from './utils'

function Breadcrumbs<T>(props: BreadcrumbsProps<T>) {
  return <AriaBreadcrumbs {...props} className={twMerge('flex gap-1', props.className)} />
}

function Breadcrumb(props: BreadcrumbProps & Omit<LinkProps, 'className'>) {
  return (
    <AriaBreadcrumb
      {...props}
      className={cx(
        props.className,
        "flex cursor-default items-center gap-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      )}
    >
      {({ isCurrent }) => (
        <>
          <Link
            className={
              isCurrent ? 'text-foreground' : 'text-muted-foreground hover:text-foreground pressed:text-foreground'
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
