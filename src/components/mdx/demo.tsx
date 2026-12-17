import { IconCode } from '@tabler/icons-react'
import { cn } from 'cn'
import { Suspense, useState } from 'react'

import { previews } from '@/components/samples/generated/previews'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useRegistry } from '@/hooks/use-fetch-registry'

import { BlockCodeClient } from './block-code-client'
import { CLI } from './cli'

export function Demo({
  component,
  containerClassName,
  className,
}: {
  component: string
  containerClassName?: string
  className?: string
}) {
  const Component = previews[component]?.component
  const componentName = component.split('/').pop() ?? component
  const [isOpen, setIsOpen] = useState(false)

  const { registry, isLoading, isError } = useRegistry(componentName)

  return (
    <div className={cn('group/demo relative mt-2 overflow-hidden rounded-lg border bg-background', containerClassName)}>
      <div className='flex w-full items-center justify-between gap-1 overflow-hidden bg-muted px-2 py-1 backdrop-blur-2xl'>
        <Badge className='text-xs font-medium'>{componentName}</Badge>
        <Dialog onOpenChange={setIsOpen} isOpen={isOpen}>
          <Button size='icon-sm' variant='outline'>
            <IconCode />
          </Button>
          <Dialog.Content className='sm:max-w-5xl'>
            <Dialog.Header>
              <Dialog.Title>{component.split('/').pop()}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <div className='mb-4 space-y-2'>
                <h3 className='text-sm font-medium'>CLI</h3>
                <CLI command='add' items={`${component.split('/').pop()}`} />
              </div>
              <div className='space-y-2'>
                <h3 className='text-sm font-medium'>Manual Code</h3>
                {registry && !isLoading && !isError ? (
                  <BlockCodeClient code={registry?.files?.[0]?.content ?? ''} title={`${componentName}.tsx`} />
                ) : (
                  <Skeleton className='h-[55vh] w-full animate-pulse rounded-lg border bg-muted' />
                )}
              </div>
            </Dialog.Body>
          </Dialog.Content>
        </Dialog>
      </div>
      <div
        className={cn(
          'relative flex min-h-52 items-center justify-center px-8 py-12 has-data-[slot=card]:w-full has-data-[slot=chart]:p-2! has-data-[slot=command]:p-0! has-data-[slot=chart]:**:data-[slot=card]:w-full max-sm:px-4 [&:has(>[data-slot=field]:only-child)]:grid',
          className,
        )}
      >
        {Component && (
          <Suspense fallback={<Skeleton className='flex size-full items-center justify-center' />}>
            <Component />
          </Suspense>
        )}
      </div>
    </div>
  )
}
