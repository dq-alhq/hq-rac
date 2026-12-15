'use client'

import type { ComponentPropsWithoutRef } from 'react'

import { Sidebar } from '@/components/ui/sidebar'

import type { NavItem } from './data'

export function NavSecondary({
  items,
  ...props
}: {
  items: NavItem[]
} & ComponentPropsWithoutRef<typeof Sidebar.Group>) {
  return (
    <Sidebar.Group {...props}>
      {items.map((item) => (
        <Sidebar.Item textValue={item.title} key={item.title} href={item.url}>
          <Sidebar.ItemContent>
            <Sidebar.Link>
              {item.icon && <item.icon />}
              <span>{item.title}</span>
            </Sidebar.Link>
          </Sidebar.ItemContent>
        </Sidebar.Item>
      ))}
    </Sidebar.Group>
  )
}
