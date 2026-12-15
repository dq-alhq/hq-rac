'use client'
import type { ComponentProps } from 'react'

import { ThemeToggle } from '@/components/theme-toggle'
import { Navbar } from '@/components/ui/navbar'

import { AppBreadcrumbs } from './app-breadcrumbs'
import { navItems, teams, user } from './data'
import { NavDocuments } from './nav-documents'
import { NavMain } from './nav-main'
import { NavSecondary } from './nav-secondary'
import { NavUser } from './nav-user'
import { TeamSwitcher } from './team-switcher'

export function AppNavbar(props: ComponentProps<typeof Navbar>) {
  return (
    <Navbar {...props}>
      <Navbar.Content>
        <Navbar.Header>
          <TeamSwitcher teams={teams} />
        </Navbar.Header>
        <NavMain items={navItems.navMain} />
        <NavDocuments items={navItems.documents} />
        <NavSecondary items={navItems.navSecondary} />
      </Navbar.Content>
      <AppBreadcrumbs />
      <Navbar.Actions>
        <ThemeToggle variant='ghost' />
        <NavUser user={user} />
      </Navbar.Actions>
    </Navbar>
  )
}
