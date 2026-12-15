import type { RegistryItem } from 'shadcn/schema'

import { IconLayoutSidebar } from '@tabler/icons-react'
import { cn } from 'cn'
import { useEffect, useState } from 'react'

import { CLI } from '@/components/mdx/cli'
import { FileIcon } from '@/components/mdx/file-icon'
import { Button } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { Tree, TreeItem, type Selection } from '@/components/ui/tree'

import { Fleet } from './fleet'

export function ManualInstall({ component }: { component: string }) {
  const [registry, setRegistry] = useState<RegistryItem | null>(null)
  const [expanded, setExpanded] = useState<boolean>(true)
  const [selectedFile, setSelectedFile] = useState<{
    id: string
    name: string
    content: string
  }>({
    id: '',
    name: '',
    content: '',
  })

  useEffect(() => {
    let cancelled = false

    async function loadRegistry() {
      try {
        const res = await fetch(`/r/${component}.json`)

        if (!res.ok) {
          throw new Error('Failed to load registry')
        }

        const data = await res.json()

        if (!cancelled) {
          setRegistry(data)
          const file = data.files?.[0]
          setSelectedFile({
            id: file?.path || '',
            name: file?.path.split('/').pop() || '',
            content: file?.content || '',
          })
        }
      } catch (error) {
        if (!cancelled) {
          console.error('Failed to load registry', error)
        }
      }
    }

    loadRegistry()

    return () => {
      cancelled = true
    }
  }, [component])

  const getCode = (value: Selection) => {
    const name = [...value].join('')
    if (name.includes('blocks')) {
      const file = registry?.files?.find((file) => file.path === name)
      setSelectedFile({
        id: name,
        name: file?.path.split('/').pop() || '',
        content: file?.content || '',
      })
    } else {
      fetch(`/r/${name.split('/').pop()}.json`)
        .then((res) => res.json())
        .then((data: RegistryItem) => {
          const file = data.files?.[0]

          setSelectedFile({
            id: name,
            name: file?.path.split('/').pop() || '',
            content: file?.content || '',
          })
        })
    }
  }

  return (
    <div className='grid gap-2'>
      {registry?.dependencies && (
        <>
          <p>First install the dependencies</p>
          <CLI command='install' items={registry?.dependencies} />
        </>
      )}
      <p>Add these files to your project</p>
      <div className='flex flex-col overflow-hidden rounded-lg border bg-transparent sm:flex-row'>
        <div
          className={cn(
            'shrink-0 overflow-auto transition-[width,height]',
            expanded ? 'h-64 w-full sm:h-full sm:max-h-110 sm:w-64' : 'h-0 sm:w-0',
          )}
        >
          <div className='sticky top-0 z-60 flex h-10 items-center border-b bg-muted p-2'>Files</div>
          <Tree
            aria-label='Files'
            defaultExpandedKeys={['components', 'ui']}
            onSelectionChange={getCode}
            selectedKeys={[selectedFile.id]}
            selectionMode='single'
          >
            {registry?.type === 'registry:block' && (
              <Tree.Item id='app' title='app'>
                {registry?.files
                  ?.filter((file) => file.type === 'registry:page')
                  .map((file) => (
                    <TreeItem id={file.path} key={file.path} title={file.path} />
                  ))}
              </Tree.Item>
            )}
            <TreeItem title='components'>
              {registry?.registryDependencies && (
                <TreeItem title='ui'>
                  {registry.type === 'registry:ui' && <TreeItem title={component} />}
                  {registry.registryDependencies
                    .filter((c) => !c.includes('utils') && !c.includes('use-'))
                    .map((c) => (
                      <TreeItem key={c} title={c} />
                    ))}
                </TreeItem>
              )}
              {registry?.type === 'registry:block' && (
                <TreeItem id='blocks' title='blocks'>
                  {registry?.files
                    ?.filter((file) => file.type !== 'registry:page')
                    .map((file) => (
                      <TreeItem id={file.path} key={file.path} title={file.path} />
                    ))}
                </TreeItem>
              )}
            </TreeItem>
            {/* {registry?.registryDependencies?.join().includes('utils') && (
              <TreeItem id='lib' title='lib'>
                {registry.registryDependencies
                  .filter((c) => c.includes('utils'))
                  .map((c) => (
                    <TreeItem id={c} key={c} title={c} />
                  ))}
              </TreeItem>
            )}
            {registry?.registryDependencies?.join().includes('use-') && (
              <Tree.Item id='hooks' title='hooks'>
                {registry.registryDependencies
                  .filter((c) => c.includes('use-'))
                  .map((c) => (
                    <TreeItem id={c} key={c} title={c} />
                  ))}
              </Tree.Item>
            )} */}
          </Tree>
        </div>
        <div
          className={cn(
            'relative isolate flex flex-1 flex-col overflow-x-auto overflow-y-hidden **:my-0',
            expanded && 'border-l',
          )}
        >
          <button
            aria-label='Toggle Sidebar'
            className={cn(
              'absolute inset-x-0 z-40 h-1 w-full transition-all ease-linear sm:inset-y-0 sm:h-full sm:w-1',
              'after:top-full hover:bg-primary sm:after:top-auto sm:after:left-full',
              expanded ? 'cursor-n-resize sm:cursor-w-resize' : 'cursor-s-resize sm:cursor-e-resize',
            )}
            onClick={() => setExpanded(!expanded)}
            title='Toggle Sidebar'
            type='button'
          />
          <div className='flex h-10! items-center gap-2 border-b bg-muted p-2'>
            <Button onPress={() => setExpanded(!expanded)} size='icon-xs' variant='outline'>
              <IconLayoutSidebar className='rotate-90 sm:rotate-0' />
            </Button>
            <FileIcon className='size-4' lang={selectedFile?.name.split('.').pop() || 'tsx'} />
            <span>{selectedFile?.name}</span>
          </div>
          {/* <Code
            className='flex-1 rounded-none **:[pre]:min-h-100'
            code={selectedFile?.content.replaceAll(`blocks/${component}/components`, 'block-components')}
            copy
          /> */}
        </div>
      </div>
    </div>
  )
}

export function Install({ component }: { component: string }) {
  return (
    <Tabs>
      <Tabs.List>
        <Tabs.Trigger id='cli'>CLI</Tabs.Trigger>
        <Tabs.Trigger id='manual'>Manual</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Contents>
        <Tabs.Content id='cli'>
          <CLI command='add' items={component} />
        </Tabs.Content>
        <Tabs.Content id='manual'>
          <Fleet component={component} />
        </Tabs.Content>
      </Tabs.Contents>
    </Tabs>
  )
}
