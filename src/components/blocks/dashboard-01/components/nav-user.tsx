'use client'

import { IconBell, IconCreditCard, IconDotsVertical, IconLogout, IconUser } from '@tabler/icons-react'

import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

import type { User } from './data'

export function NavUser({ user }: { user: User }) {
  return (
    <Menu className='w-(--trigger-width)'>
      <Button variant='ghost' className='h-12 w-full group-data-[collapsible=icon]:h-8'>
        <Avatar className='size-8 grayscale'>
          <Avatar.Image alt={user.name} src={user.avatar} />
          <Avatar.Fallback>CN</Avatar.Fallback>
        </Avatar>
        <div className='grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden'>
          <span className='truncate font-medium'>{user.name}</span>
          <span className='truncate text-xs'>{user.email}</span>
        </div>
        <IconDotsVertical className='ml-auto size-4 group-data-[collapsible=icon]:hidden' />
      </Button>
      <Menu.Content>
        <Menu.Header className='p-0 font-normal'>
          <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
            <Avatar className='size-8'>
              <Avatar.Image alt={user.name} src={user.avatar} />
              <Avatar.Fallback>CN</Avatar.Fallback>
            </Avatar>
            <div className='grid flex-1 text-left text-sm leading-tight'>
              <span className='truncate font-medium'>{user.name}</span>
              <span className='truncate text-xs text-muted-foreground'>{user.email}</span>
            </div>
          </div>
        </Menu.Header>
        <Menu.Separator />
        <Menu.Section>
          <Menu.Item>
            <IconUser />
            Account
          </Menu.Item>
          <Menu.Item>
            <IconCreditCard />
            Billing
          </Menu.Item>
          <Menu.Item>
            <IconBell />
            Notifications
          </Menu.Item>
        </Menu.Section>
        <Menu.Separator />
        <Menu.Item variant='destructive'>
          <IconLogout />
          Log out
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
