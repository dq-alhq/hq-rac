import type { CSSProperties } from 'react'

import { IconDashboard, IconDots, IconTerminal } from '@tabler/icons-react'
import { createFileRoute } from '@tanstack/react-router'

import { IconApp } from '@/components/icons'
import { Menu } from '@/components/ui/menu'
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { Skeleton } from '@/components/ui/skeleton'

export const Route = createFileRoute('/sidebar')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <SidebarProvider
      style={
        {
          '--sidebar-width': 'calc(var(--spacing) * 72)',
          '--header-height': 'calc(var(--spacing) * 12)',
        } as CSSProperties
      }
    >
      <Sidebar variant='sidebar' collapsible='icon'>
        <Sidebar.Header>
          <Sidebar.Link href='#'>
            <IconApp />
            <span className='text-base font-semibold'>HQ</span>
          </Sidebar.Link>
        </Sidebar.Header>
        <Sidebar.Separator />
        <Sidebar.Content>
          <Sidebar.Nav>
            <Sidebar.Item href='#' id='dashboard' textValue='Dashboard'>
              <Sidebar.ItemContent>
                <Sidebar.Link>
                  <IconDashboard />
                  Dashboard
                </Sidebar.Link>
                <Sidebar.ItemBadge>5 New</Sidebar.ItemBadge>
                <Menu>
                  <Sidebar.ItemAction>
                    <IconDots />
                  </Sidebar.ItemAction>
                  <Menu.Content>
                    <Menu.Item>New</Menu.Item>
                    <Menu.Item>Open</Menu.Item>
                    <Menu.Item>Save</Menu.Item>
                  </Menu.Content>
                </Menu>
              </Sidebar.ItemContent>
            </Sidebar.Item>
            <Sidebar.Item id='playground' textValue='Playground'>
              <Sidebar.ItemContent>
                <Sidebar.Link href='#'>
                  <IconTerminal />
                  Playground
                </Sidebar.Link>
                <Menu>
                  <Sidebar.ItemAction>
                    <IconDots />
                  </Sidebar.ItemAction>
                  <Menu.Content>
                    <Menu.Item>New</Menu.Item>
                    <Menu.Item>Open</Menu.Item>
                    <Menu.Item>Save</Menu.Item>
                  </Menu.Content>
                </Menu>
                <Sidebar.ItemBadge>5 New</Sidebar.ItemBadge>
              </Sidebar.ItemContent>
              <Sidebar.Item id='history' href='#' textValue='History'>
                <Sidebar.ItemContent>
                  <Sidebar.Link>History</Sidebar.Link>
                </Sidebar.ItemContent>
              </Sidebar.Item>
              <Sidebar.Item id='starred' href='#' textValue='Starred'>
                <Sidebar.ItemContent>
                  <Sidebar.Link>Starred</Sidebar.Link>
                </Sidebar.ItemContent>
              </Sidebar.Item>
            </Sidebar.Item>
          </Sidebar.Nav>
        </Sidebar.Content>
        <Sidebar.Footer>Footer</Sidebar.Footer>
        <Sidebar.Rail />
      </Sidebar>
      <SidebarInset>
        <div className='flex flex-1 flex-col gap-4 p-4'>
          <div className='grid auto-rows-min gap-4 md:grid-cols-3'>
            <Skeleton className='aspect-video' />
            <Skeleton className='aspect-video' />
            <Skeleton className='aspect-video' />
          </div>
          <Skeleton className='min-h-screen flex-1 md:min-h-min' />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
