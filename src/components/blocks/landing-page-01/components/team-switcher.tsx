'use client'

import { IconCircle, IconPlus, IconSelector } from '@tabler/icons-react'
import { useState } from 'react'

import { Menu } from '@/components/ui/menu'
import { Navbar } from '@/components/ui/navbar'

import type { Team } from './data'

export function TeamSwitcher({ teams }: { teams: Team[] }) {
  const [activeTeam, setActiveTeam] = useState(teams[0])

  if (!activeTeam) {
    return null
  }

  return (
    <Navbar.Menu>
      <Navbar.MenuItem>
        <Menu className='min-w-56' placement='bottom start'>
          <Navbar.MenuButton
            className='data-expanded:bg-sidebar-accent data-expanded:text-sidebar-accent-foreground'
            size='lg'
          >
            <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground'>
              {activeTeam.logo ? <activeTeam.logo className='size-4' /> : <IconCircle className='size-4' />}
            </div>
            <div className='grid flex-1 text-left text-sm leading-tight'>
              <span className='font-medium whitespace-nowrap'>{activeTeam.name}</span>
              <span className='text-xs whitespace-nowrap'>{activeTeam.plan}</span>
            </div>
            <IconSelector className='ml-auto' />
          </Navbar.MenuButton>
          <Menu.Content>
            <Menu.Header>Teams</Menu.Header>
            {teams.map((team, index) => (
              <Menu.Item shortcut={`⌘${index + 1}`} key={team.name} onAction={() => setActiveTeam(team)}>
                <div className='flex items-center gap-2 p-1'>
                  <div className='flex size-6 items-center justify-center rounded-md border'>
                    {team.logo ? (
                      <team.logo className='size-3.5 shrink-0' />
                    ) : (
                      <IconCircle className='size-3.5 shrink-0' />
                    )}
                  </div>
                  {team.name}
                </div>
              </Menu.Item>
            ))}
            <Menu.Separator />
            <Menu.Item>
              <div className='flex items-center gap-2 p-1'>
                <div className='flex size-6 items-center justify-center rounded-md border bg-transparent'>
                  <IconPlus className='size-4' />
                </div>
                <div className='font-medium text-muted-foreground'>Add team</div>
              </div>
            </Menu.Item>
          </Menu.Content>
        </Menu>
      </Navbar.MenuItem>
    </Navbar.Menu>
  )
}
