'use client'

import { IconBell, IconCircleCheck, IconCreditCard, IconLogout, IconSparkles, IconUser } from '@tabler/icons-react'

import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

import type { User } from './data'

export const NavUser = ({ user }: { user: User }) => {
  return (
    <Menu placement='bottom end'>
      <Button
        className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
        variant='ghost'
      >
        <Avatar className='size-8 rounded-md'>
          <Avatar.Image alt={user.name} src={user.avatar} />
          <Avatar.Fallback>
            <IconUser />
          </Avatar.Fallback>
        </Avatar>
      </Button>
      <Menu.Content className='min-w-56 rounded-lg'>
        <Menu.Header className='p-0 font-normal'>
          <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
            <Avatar className='size-8 rounded-md'>
              <Avatar.Image alt={user.name} src={user.avatar} />
              <Avatar.Fallback>
                <IconUser />
              </Avatar.Fallback>
            </Avatar>
            <div className='grid flex-1 text-left text-sm leading-tight'>
              <span className='truncate font-medium'>{user.name}</span>
              <span className='truncate text-xs'>{user.email}</span>
            </div>
          </div>
        </Menu.Header>
        <Menu.Separator />
        <Menu.Section>
          <Menu.Item>
            <IconSparkles />
            Upgrade to Pro
          </Menu.Item>
        </Menu.Section>
        <Menu.Separator />
        <Menu.Section>
          <Menu.Item>
            <IconCircleCheck />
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
        <Menu.Item>
          <IconLogout />
          Log out
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
