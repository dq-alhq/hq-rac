import { IconCode, IconDownload, IconTextWrap } from '@tabler/icons-react'
import { cn } from 'cn'
import { Suspense, useEffect, useState } from 'react'

import { previews } from '@/components/samples/generated/previews'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { siteConfig } from '@/config/site'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'

import { CodeBlock } from '../ui/code-block'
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
  const [isOpen, setIsOpen] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [wrap, setWrap] = useState(false)

  const componentName = component.split('/').pop()
  const lines = useHighlightedCode(code ?? '', 'tsx')

  useEffect(() => {
    if (!isOpen || code !== null) return

    let cancelled = false

    async function loadCode() {
      setIsLoading(true)

      try {
        const res = await fetch(`${siteConfig.url}/r/${componentName}.json`)

        if (!res.ok) {
          throw new Error('Failed to load code')
        }

        const data = await res.json()

        if (!cancelled) {
          setCode(data.files[0].content)
        }
      } catch (error) {
        if (!cancelled) {
          console.error('Failed to load code', error)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadCode()

    return () => {
      cancelled = true
    }
  }, [isOpen, code, componentName])

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }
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
                {code && !isLoading ? (
                  <CodeBlock>
                    <CodeBlock.Header className='absolute top-0 right-0 z-10 flex items-center gap-1'>
                      <CodeBlock.Actions>
                        <Button
                          variant='outline'
                          size='icon-sm'
                          aria-label='Wrap lines'
                          aria-pressed={wrap}
                          className='aria-pressed:text-foreground'
                          onPress={() => setWrap(!wrap)}
                        >
                          <IconTextWrap />
                        </Button>
                        <Button
                          variant='outline'
                          size='icon-sm'
                          aria-label='Download'
                          onPress={() => download(code, `${componentName}.tsx`)}
                        >
                          <IconDownload />
                        </Button>
                        <CodeBlock.CopyButton size='icon-sm' variant='outline' value={code} />
                      </CodeBlock.Actions>
                    </CodeBlock.Header>
                    <CodeBlock.Content className='h-[55vh]' wrap={wrap}>
                      {lines.map((line, index) => (
                        <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
                      ))}
                    </CodeBlock.Content>
                  </CodeBlock>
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
