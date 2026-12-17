import { IconChevronRight, IconFolder, IconFolderOpen } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useState } from 'react'
import { Button, Tree, TreeItem, TreeItemContent, type Selection, type TreeItemProps } from 'react-aria-components'

import { useRegistry } from '@/hooks/use-fetch-registry'

import { Skeleton } from '../ui/skeleton'
import { BlockCodeClient } from './block-code-client'
import { CLI } from './cli'
import { FileIcon } from './file-icon'

export function Fleet({ component }: { component: string }) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true)
  const [selectedFileId, setSelectedFileId] = useState<string>(component)
  const { registry, isError, isLoading } = useRegistry(component)
  const {
    registry: selectedRegistry,
    isError: selectedIsError,
    isLoading: selectedIsLoading,
  } = useRegistry(selectedFileId)

  const onSelectionChange = (value: Selection) => {
    const name = [...value].join('')
    if (name === 'components' || name === 'ui') return
    setSelectedFileId(name)
  }

  if (isLoading) return <Skeleton className='h-9 w-full border' />
  if (isError || !registry) {
    return (
      <Skeleton className='flex h-9 w-full items-center justify-center border border-destructive bg-destructive/10 text-destructive'>
        Error loading registry
      </Skeleton>
    )
  }

  const uiComponents: { id: string; title: string }[] = [
    { id: component, title: `${component}.tsx` },
    ...(registry?.registryDependencies
      ?.filter((d) => !d.includes('use'))
      .map((dep) => ({ id: `${dep.split('/').pop() ?? dep}`, title: `${dep.split('/').pop() ?? dep}.tsx` })) || []),
  ]

  return (
    <div className='space-y-2'>
      <CLI items={[...(registry.dependencies ?? []), ...(registry.devDependencies ?? [])]} command='install' />
      <div
        data-sidebar={sidebarOpen}
        className='relative flex w-full flex-col items-center justify-between overflow-hidden rounded-lg border bg-sidebar shadow-sm sm:text-sm lg:flex-row'
      >
        <Tree
          className={cn(
            'flex flex-col gap-px self-start overflow-auto transition-[width,height]',
            sidebarOpen ? 'h-36 w-full lg:h-full lg:w-[30%]' : 'size-0',
          )}
          aria-label='Fleet'
          onSelectionChange={onSelectionChange}
          defaultExpandedKeys={['components', 'ui']}
          selectedKeys={[selectedFileId]}
          selectionMode='single'
          disallowEmptySelection
        >
          <Item id='components' title='components'>
            <Item id='ui' title='ui'>
              {uiComponents.map((c) => (
                <Item key={c.id} id={c.id} title={c.title} />
              ))}
            </Item>
          </Item>
        </Tree>

        <div className={cn('relative transition', sidebarOpen ? 'w-full lg:w-[70%]' : 'w-full')}>
          <Button
            aria-label='Toggle Sidebar'
            className={cn(
              'absolute inset-x-0 z-40 h-1 w-full transition-all lg:inset-y-0 lg:h-full lg:w-1',
              'after:top-full hover:bg-primary lg:after:top-auto lg:after:left-full',
              sidebarOpen ? 'cursor-n-resize lg:cursor-w-resize' : 'cursor-s-resize lg:cursor-e-resize',
            )}
            onPress={() => setSidebarOpen(!sidebarOpen)}
            type='button'
          />
          {selectedIsLoading ? (
            <Skeleton className='size-full min-h-[50vh] rounded-lg border' />
          ) : selectedIsError || !selectedRegistry ? (
            <Skeleton className='flex size-full min-h-[50vh] items-center justify-center rounded-lg border border-destructive bg-destructive/10 text-destructive'>
              Error loading registry
            </Skeleton>
          ) : (
            <BlockCodeClient
              title={selectedRegistry?.files?.[0].path?.split('/').pop() ?? ''}
              code={selectedRegistry?.files?.[0].content ?? ''}
            />
          )}
        </div>
      </div>
    </div>
  )
}

const styles = cva(
  'flex w-full items-center gap-1 rounded py-1 text-xs whitespace-nowrap outline-hidden focus-visible:ring-2 focus-visible:ring-ring **:[svg]:pointer-events-none **:[svg]:size-3.5 **:[svg]:shrink-0',
  {
    variants: {
      isSelected: {
        false: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-pressed:bg-sidebar-accent/90',
        true: 'bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80 data-pressed:bg-sidebar-accent/90',
      },
      isDisabled: {
        true: 'opacity-50',
      },
    },
  },
)

const Item = ({ title, id, ...props }: Partial<TreeItemProps> & { title: string }) => {
  return (
    <TreeItem {...props} id={id} textValue={title} className={styles}>
      <TreeItemContent {...props}>
        {({ hasChildItems, isExpanded }) => (
          <>
            <div className='relative w-[calc(calc(var(--tree-item-level)-1)*(--spacing(1.5)))] shrink-0' />
            <div className='w-[calc(calc(var(--tree-item-level)-1)*(--spacing(3)))] shrink-0' />
            {hasChildItems ? (
              <Button
                className='inline-flex w-full grow items-center justify-start gap-1 outline-hidden'
                data-slot='tree-item'
                slot='chevron'
              >
                <IconChevronRight
                  className={cn('transition-transform', isExpanded && 'rotate-90')}
                  data-slot='indicator'
                />
                {isExpanded ? <IconFolderOpen /> : <IconFolder />}
                {title}
              </Button>
            ) : (
              <>
                <div className='relative w-[calc(calc(var(--tree-item-level)-1)*(--spacing(1.5)))] shrink-0' />
                <span
                  className='inline-flex w-full cursor-default items-center justify-start gap-1 whitespace-nowrap outline-hidden select-none'
                  data-slot='tree-item'
                >
                  <FileIcon className='size-4' lang={title?.split('.').pop() || 'tsx'} />
                  {title}
                </span>
              </>
            )}
          </>
        )}
      </TreeItemContent>
      {props.children}
    </TreeItem>
  )
}
