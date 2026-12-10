import { IconBrandGithub } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'

import { IconApp } from '../icons'
import { ThemeToggle } from '../theme-toggle'
import { LinkButton } from '../ui/button'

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
              {/* <NavLink to={'/docs'}>Docs</NavLink>
              <NavLink to={'/themes'}>Themes</NavLink> */}
            </div>
          </div>
          <div className='flex items-center gap-x-1.5'>
            <LinkButton
              size='icon'
              variant='outline'
              href='https://github.com/hq-kit/ui-base'
              rel='noopener'
              target='_blank'
            >
              <IconBrandGithub />
            </LinkButton>
            <ThemeToggle variant={'outline'} />
          </div>
        </div>
      </div>
    </header>
  )
}
