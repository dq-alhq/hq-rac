import type { Key } from 'react-aria-components/Tabs'

import { IconFolder, IconHome, IconSearch, IconSettings } from '@tabler/icons-react'
import { useState } from 'react'

import { Tabs } from '@/components/ui/tabs'

export default () => {
  const [tab, setTab] = useState<Key>('files')

  return (
    <div className='flex flex-col gap-4'>
      <Tabs selectedKey={tab} onSelectionChange={setTab}>
        <Tabs.List aria-label='Tabs' className='w-full'>
          <Tabs.Trigger id='home'>
            <IconHome />
            Home
          </Tabs.Trigger>
          <Tabs.Trigger id='files'>
            <IconFolder />
            Files
          </Tabs.Trigger>
          <Tabs.Trigger id='search'>
            <IconSearch />
            Search
          </Tabs.Trigger>
          <Tabs.Trigger id='settings'>Settings</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Contents>
          <Tabs.Content className='flex items-center justify-center' id='home'>
            <IconHome size={48} />
          </Tabs.Content>
          <Tabs.Content className='flex items-center justify-center' id='files'>
            <IconFolder size={48} />
          </Tabs.Content>
          <Tabs.Content className='flex items-center justify-center' id='search'>
            <IconSearch size={48} />
          </Tabs.Content>
          <Tabs.Content className='flex items-center justify-center' id='settings'>
            <IconSettings size={48} />
          </Tabs.Content>
        </Tabs.Contents>
      </Tabs>
      <p>Selected tab: {tab}</p>
    </div>
  )
}
