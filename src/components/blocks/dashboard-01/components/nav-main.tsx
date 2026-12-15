'use client'

import { IconCirclePlus, IconMail } from '@tabler/icons-react';

import { Sidebar } from '@/components/ui/sidebar';

import type { NavItem } from './data';

export function NavMain({ items }: { items: NavItem[] }) {
  return (
    <Sidebar.Group>
      <Sidebar.Item textValue='Quick Create' key='quick-create' href='#'>
        <Sidebar.ItemContent>
          <Sidebar.Link>
            <IconCirclePlus />
            <span>Quick Create</span>
          </Sidebar.Link>
          <Sidebar.ItemAction>
            <IconMail />
            <span className='sr-only'>Inbox</span>
          </Sidebar.ItemAction>
        </Sidebar.ItemContent>
      </Sidebar.Item>
      {items.map((item) => (
        <Sidebar.Item textValue={item.title} key={item.title} href={item.items ? undefined : item.url}>
          <Sidebar.ItemContent>
            <Sidebar.Link>
              {item.icon && <item.icon />}
              <span>{item.title}</span>
            </Sidebar.Link>
          </Sidebar.ItemContent>
          {item.items?.map((subItem) => (
            <Sidebar.Item textValue={subItem.title} key={subItem.title} href={subItem.url}>
              <Sidebar.ItemContent>
                <Sidebar.Link>
                  {subItem.icon && <subItem.icon />}
                  <span>{subItem.title}</span>
                </Sidebar.Link>
              </Sidebar.ItemContent>
            </Sidebar.Item>
          ))}
        </Sidebar.Item>
      ))}
    </Sidebar.Group>
  )
}
