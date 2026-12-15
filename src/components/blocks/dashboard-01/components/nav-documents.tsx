'use client'

import { IconDots, IconFolder, IconShare3, IconTrash } from '@tabler/icons-react'

import { Menu } from '@/components/ui/menu'
import { Sidebar } from '@/components/ui/sidebar'

import type { NavItem } from './data'

export function NavDocuments({ items }: { items: NavItem[] }) {
  return (
    <Sidebar.Group title='Documents'>
      {items.map((item) => (
        <Sidebar.Item textValue={item.title} key={item.title}>
          <Sidebar.ItemContent>
            <Sidebar.Link>
              {item.icon && <item.icon />}
              <span>{item.title}</span>
            </Sidebar.Link>
            <Menu>
              <Sidebar.ItemAction>
                <IconDots />
                <span className='sr-only'>More</span>
              </Sidebar.ItemAction>
              <Menu.Content>
                <Menu.Item>
                  <IconFolder />
                  <span>Open</span>
                </Menu.Item>
                <Menu.Item>
                  <IconShare3 />
                  <span>Share</span>
                </Menu.Item>
                <Menu.Separator />
                <Menu.Item variant='destructive'>
                  <IconTrash />
                  <span>Delete</span>
                </Menu.Item>
              </Menu.Content>
            </Menu>
          </Sidebar.ItemContent>
        </Sidebar.Item>
      ))}
      <Sidebar.Item textValue='More'>
        <Sidebar.ItemContent>
          <Sidebar.Link>
            <IconDots />
            <span>More</span>
          </Sidebar.Link>
        </Sidebar.ItemContent>
      </Sidebar.Item>
    </Sidebar.Group>
  )
}
