'use client'

import { IconChevronDown } from '@tabler/icons-react'

import { Menu } from '@/components/ui/menu'
import { Navbar } from '@/components/ui/navbar'

import type { NavItem } from './data'

export function NavMain({ items }: { items: NavItem[] }) {
  return (
    <Navbar.Group>
      <Navbar.GroupContent>
        <Navbar.Menu>
          {items.map((item) =>
            item?.items ? (
              <Menu key={item.title}>
                <Navbar.MenuItem>
                  <Navbar.MenuButton isActive={item.isActive}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                    <IconChevronDown className='ml-auto' data-slot='chevron' />
                  </Navbar.MenuButton>
                </Navbar.MenuItem>
                <Menu.Content>
                  {item.items?.map((subItem) => (
                    <Menu.Item href={subItem.url} key={subItem.title}>
                      {subItem.title}
                    </Menu.Item>
                  ))}
                </Menu.Content>
              </Menu>
            ) : (
              <Navbar.MenuItem key={item.title}>
                <Navbar.MenuButton href={item.url} isActive={item.isActive}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </Navbar.MenuButton>
              </Navbar.MenuItem>
            ),
          )}
        </Navbar.Menu>
      </Navbar.GroupContent>
    </Navbar.Group>
  )
}
