'use client'

import { IconColorSwatch } from '@tabler/icons-react'
import { ClientOnly } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

import { Button } from '@/components/ui/button'

import { Sheet } from '../ui/sheet'
import { Skeleton } from '../ui/skeleton'

const ThemeControlPanel = lazy(() => import('@/components/theme-customizer/theme-control-panel'))

export default function ThemeCustomizer() {
  return (
    <Sheet>
      <Button
        className='fixed top-16 right-0 z-50 rounded-r-none rtl:left-0'
        name='Theme Customizer Toggle'
        size='icon'
      >
        <IconColorSwatch />
      </Button>
      <Sheet.Content position='end' backdropClassName='backdrop-blur-none! bg-transparent!'>
        <Sheet.Header>
          <Sheet.Title>Theme Customizer</Sheet.Title>
          <Sheet.Description>Pick a style and color for your components.</Sheet.Description>
        </Sheet.Header>
        <ClientOnly fallback={<ThemeControlPanelSkeleton />}>
          <Suspense fallback={<ThemeControlPanelSkeleton />}>
            <ThemeControlPanel />
          </Suspense>
        </ClientOnly>
      </Sheet.Content>
    </Sheet>
  )
}

const ThemeControlPanelSkeleton = () => {
  return (
    <div className='space-y-4'>
      <Skeleton className='h-8 w-full bg-border' />
      <div className='cn-radio-group grid-cols-2 gap-2'>
        <span className='cn-label'>Icon Library</span>
        <span className='cn-label'>Style</span>
        <Skeleton className='h-8 w-full bg-border' />
        <Skeleton className='h-8 w-full bg-border' />
      </div>
      <div className='h-px w-full bg-border' />
      <div className='cn-radio-group grid-cols-2 gap-2'>
        <span className='cn-label'>Font Sans</span>
        <span className='cn-label'>Font Mono</span>
        <Skeleton className='h-8 w-full bg-border' />
        <Skeleton className='h-8 w-full bg-border' />
      </div>
      <Skeleton className='h-8 w-full bg-border' />
      <Skeleton className='h-8 w-full bg-border' />
      <Skeleton className='h-8 w-full bg-border' />
    </div>
  )
}
