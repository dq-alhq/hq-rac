import { IconBrandGithub } from '@tabler/icons-react'
import { Link, type LinkProps } from '@tanstack/react-router'
import { motion } from 'motion/react'

import { siteConfig } from '@/config/site'

import { IconApp } from '../icons'
import { ThemeToggle } from '../theme-toggle'
import { LinkButton } from '../ui/button'
import CommandPalette from './command-palette'

export default function AppNavbar() {
  return (
    <header className='sticky top-0 z-20 h-14 overflow-hidden border-b bg-sidebar/20 backdrop-blur-lg lg:block'>
      <div className='mx-auto h-full px-4 sm:px-6 lg:max-w-(--breakpoint-2xl) lg:px-8 xl:border-x'>
        <div className='relative flex items-center justify-between py-2.5'>
          <div className='flex items-center gap-x-1.5'>
            <Link className='mr-4 flex items-center gap-x-1.5' to='/'>
              <IconApp className='size-6 text-foreground' />
              <span className='ml-1 space-x-1'>
                <strong className='font-bold text-foreground'>HQ</strong>
                <span className='text-foreground/50'>RAC UI</span>
              </span>
            </Link>
            <div className='hidden items-center gap-1.5 sm:flex'>
              <NavLink to={'/docs'}>Docs</NavLink>
              <NavLink to={'/themes'}>Themes</NavLink>
            </div>
          </div>
          <div className='flex items-center gap-x-1.5'>
            <CommandPalette />
            <LinkButton size='icon' variant='outline' href={siteConfig.repo.url} rel='noopener' target='_blank'>
              <IconBrandGithub />
            </LinkButton>
            <ThemeToggle variant={'outline'} />
          </div>
        </div>
      </div>
    </header>
  )
}

function NavLink(props: LinkProps) {
  return (
    <Link
      {...props}
      activeOptions={{ exact: false }}
      activeProps={{ className: 'font-medium text-accent-foreground pointer-events-none' }}
      inactiveProps={{ className: 'hover:text-accent' }}
      className='group relative flex items-center gap-x-2 rounded-lg px-2 py-1 text-sm transition focus:outline-hidden *:[svg]:size-4.5'
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              className='absolute inset-0 -z-1 size-full rounded-lg bg-accent'
              layoutId='currentIndicator'
              transition={{
                type: 'spring',
                stiffness: 450,
                damping: 35,
                mass: 0.8,
              }}
            />
          )}
          {props.children}
        </>
      )}
    </Link>
  )
}
