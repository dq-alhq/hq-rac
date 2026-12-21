'use client'

import { IconHash, IconHelp, IconLogout, IconPlus, IconSettings } from '@tabler/icons-react'
import { Button } from 'react-aria-components/Button'

import { Avatar } from '@/components/ui/avatar'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button aria-label='Open Menu'>
        <Avatar>
          <Avatar.Image src='https://github.com/dq-alhq.png' />
          <Avatar.Fallback>DQ</Avatar.Fallback>
        </Avatar>
      </Button>
      <Menu.Content className='min-w-54'>
        <Menu.Header>
          <span className='block'>DQ Al Haqqi</span>
          <span className='font-normal text-muted-foreground'>@dq-alhq</span>
        </Menu.Header>
        <Menu.Separator />
        <Menu.Item>
          <IconSettings />
          Settings
        </Menu.Item>
        <Menu.Item href='#'>
          <IconPlus />
          Create Team
        </Menu.Item>
        <Menu.Item href='#' shortcut='⌘K'>
          <IconHash />
          Command Menu
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item href='#'>
          <IconHelp />
          Contact Support
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item>
          <IconLogout />
          Log out
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
