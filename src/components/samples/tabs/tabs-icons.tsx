'use client'

import { IconBell, IconKey, IconPalette } from '@tabler/icons-react'

import { Tabs } from '@/components/ui/tabs'

export default () => {
  return (
    <Tabs aria-label='Settings'>
      <Tabs.List>
        <Tabs.Trigger id='security'>
          <IconKey /> Security
        </Tabs.Trigger>
        <Tabs.Trigger id='notification'>
          <IconBell /> Notification
        </Tabs.Trigger>
        <Tabs.Trigger id='appearance'>
          <IconPalette /> Appearance
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Contents>
        <Tabs.Content id='security'>Security Settings</Tabs.Content>
        <Tabs.Content id='notification'>Notification Settings</Tabs.Content>
        <Tabs.Content id='appearance'>Appearance Settings</Tabs.Content>
      </Tabs.Contents>
    </Tabs>
  )
}
