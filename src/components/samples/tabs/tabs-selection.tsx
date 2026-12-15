import type { Key } from 'react-aria-components/Tabs'

import { IconFolder, IconHome, IconSearch, IconSettings } from '@tabler/icons-react'
import { useState } from 'react'

import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@/components/ui/tabs'

export default () => {
  const [tab, setTab] = useState<Key>('files')

  return (
    <div className='flex flex-col gap-4'>
      <Tabs selectedKey={tab} onSelectionChange={setTab}>
        <TabList aria-label='Tabs' className='w-full'>
          <Tab id='home'>
            <IconHome />
            Home
          </Tab>
          <Tab id='files'>Files</Tab>
          <Tab id='search' isDisabled>
            Search
          </Tab>
          <Tab id='settings'>Settings</Tab>
        </TabList>
        <TabPanels>
          <TabPanel className='flex items-center justify-center' id='home'>
            <IconHome size={48} />
          </TabPanel>
          <TabPanel className='flex items-center justify-center' id='files'>
            <IconFolder size={48} />
          </TabPanel>
          <TabPanel className='flex items-center justify-center' id='search'>
            <IconSearch size={48} />
          </TabPanel>
          <TabPanel className='flex items-center justify-center' id='settings'>
            <IconSettings size={48} />
          </TabPanel>
        </TabPanels>
      </Tabs>
      <p>Selected tab: {tab}</p>
    </div>
  )
}
