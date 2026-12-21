import { Link, type LinkProps } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { LayoutGroup } from 'motion/react'
import { Suspense, useId } from 'react'

import docs from '@/components-search.json'

import { Badge } from '../ui/badge'

export default function Aside() {
  const id = useId()
  return (
    <LayoutGroup id={id}>
      <aside
        className='sticky top-14 max-h-[calc(100vh-56px)] w-64 overflow-x-hidden overflow-y-auto pr-8 transition xl:w-72'
        data-docs-sidebar-scroll
      >
        <Suspense>
          {docs.map((doc) => (
            <nav aria-label='Navigation' className='flex flex-col px-4' key={doc.section}>
              <ul className='space-y-1'>
                <li className='pointer-events-none mt-6 mb-2 px-2 py-0 font-mono text-xs font-medium text-foreground uppercase'>
                  {doc.section}
                </li>
                {doc.children?.map((item) =>
                  item.slug.startsWith('/') ? (
                    <AsideLink href={item.slug} key={item.slug} target='_blank'>
                      {item.title}
                    </AsideLink>
                  ) : (
                    <AsideLink key={item.slug} params={{ _splat: item.slug }} to={'/docs/$'}>
                      {item.title}
                      {item.status && (
                        <Badge className='ml-auto' variant='destructive'>
                          {item.status}
                        </Badge>
                      )}
                    </AsideLink>
                  ),
                )}
              </ul>
            </nav>
          ))}
        </Suspense>
      </aside>
    </LayoutGroup>
  )
}

export function AsideLink(props: LinkProps) {
  return (
    <li className='relative'>
      <Link
        {...props}
        activeProps={{ className: 'font-medium text-primary pointer-events-none' }}
        inactiveProps={{ className: 'hover:text-primary' }}
        className='group relative flex items-center gap-x-2 rounded-lg px-2 py-1 text-sm text-muted-foreground transition focus:outline-hidden *:[svg]:size-4.5'
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <motion.span
                className='absolute top-1/2 -left-4 hidden h-6 w-0.5 -translate-y-1/2 rounded-full bg-primary md:block'
                layoutId='currentIndicator'
                transition={{
                  type: 'spring',
                  stiffness: 450,
                  damping: 35,
                  mass: 0.8,
                }}
              />
            )}
            {props.children}
          </>
        )}
      </Link>
    </li>
  )
}
