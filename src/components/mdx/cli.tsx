'use client'

import { IconBrandNpm, IconBrandPnpm, IconYarn } from '@tabler/icons-react'
import { cn } from 'cn'
import { useState } from 'react'

import { siteConfig } from '@/config/site'
import { copyToClipboard } from '@/lib/utils'

import { IconBrandBun } from '../icons'
import { Menu } from '../ui/menu'
import { CopyButton } from './copy-button'

interface CLIProps {
  items?: string | string[]
  command: 'add' | 'install' | 'init' | 'execute'
  registered?: boolean
  className?: string
}

const url = `${siteConfig.url}/r`

export function CLI({ items, command = 'add', registered, className }: CLIProps) {
  const [pm, setPm] = useState<'npm' | 'yarn' | 'pnpm' | 'bun'>('npm')
  const [copied, setCopied] = useState(false)

  const getCommandLine = (p: 'npm' | 'yarn' | 'pnpm' | 'bun') => {
    if (command === 'add') {
      if (registered) {
        return Array.isArray(items) ? items.map((item) => ` @hq/${item}`).join(' ') : ` @hq/${items}`
      } else {
        return Array.isArray(items) ? items.map((item) => ` ${url}/${item}`).join(' ') : ` ${url}/${items}`
      }
    }
    if (command === 'install') {
      return ` ${p === 'npm' ? 'i' : 'add'} ${Array.isArray(items) ? items.join(' ') : items}`
    }
    if (command === 'execute') {
      return ` ${items}`
    }
    return ` ${url}/default`
  }

  const getPm = (p: 'npm' | 'yarn' | 'pnpm' | 'bun') => {
    if (command === 'add') {
      switch (p) {
        case 'npm':
          return 'npx shadcn add'
        case 'pnpm':
          return 'pnpm dlx shadcn add'
        case 'yarn':
          return 'yarn dlx shadcn add'
        case 'bun':
          return 'bunx --bun shadcn add'
      }
    }
    if (command === 'init') {
      switch (p) {
        case 'npm':
          return 'npx shadcn init'
        case 'pnpm':
          return 'pnpm dlx shadcn init'
        case 'yarn':
          return 'yarn dlx shadcn init'
        case 'bun':
          return 'bunx --bun shadcn init'
      }
    }
    if (command === 'execute') {
      switch (p) {
        case 'npm':
          return 'npx'
        case 'pnpm':
          return 'pnpm dlx'
        case 'yarn':
          return 'yarn dlx'
        case 'bun':
          return 'bunx --bun'
      }
    }
    return p
  }

  const onAction = async (p: 'npm' | 'yarn' | 'pnpm' | 'bun') => {
    setPm(p)
    await copyToClipboard(`${getPm(p)}${getCommandLine(p)}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        'flex w-full items-center justify-between rounded-lg border bg-white p-1 shadow-sm sm:text-sm dark:bg-[#24292e]',
        className,
      )}
      data-theme={''}
    >
      <p className='scrollbar-none overflow-x-auto pl-2 font-mono whitespace-nowrap [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'>
        <span className='text-[#005CC5] dark:text-[#79B8FF]'>{getPm(pm)}</span>
        <span className='text-[#D73A49] dark:text-[#F97583]'>{getCommandLine(pm)}</span>
      </p>
      <Menu placement='bottom end'>
        <CopyButton isCopied={copied} size={'sm'} />
        <Menu.Content>
          <Menu.Item onClick={() => onAction('npm')}>
            <IconBrandNpm />
            NPM
          </Menu.Item>
          <Menu.Item onClick={() => onAction('yarn')}>
            <IconYarn />
            Yarn
          </Menu.Item>
          <Menu.Item onClick={() => onAction('pnpm')}>
            <IconBrandPnpm />
            PNPM
          </Menu.Item>
          <Menu.Item onClick={() => onAction('bun')}>
            <IconBrandBun />
            Bun
          </Menu.Item>
        </Menu.Content>
      </Menu>
    </div>
  )
}
