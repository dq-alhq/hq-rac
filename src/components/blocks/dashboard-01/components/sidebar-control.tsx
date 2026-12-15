'use client'
import { IconLayoutSidebar } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'
import { Select } from '@/components/ui/select'
import { Tooltip } from '@/components/ui/tooltip'

export interface Values {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
}

interface Props {
  value: Values
  onChange: (value: Values) => void
}

export const SidebarControl = ({ value, onChange }: Props) => {
  return (
    <Popover>
      <Tooltip>
        <Button className='fixed top-28 right-0 z-50 rounded-r-none' size='icon' variant='destructive'>
          <IconLayoutSidebar />
        </Button>
        <Tooltip.Content placement='start top'>For Development only, Remove this on Production</Tooltip.Content>
      </Tooltip>
      <Popover.Content placement='start top' className='w-64'>
        <Popover.Header>
          <Popover.Title>Sidebar Control</Popover.Title>
          <Popover.Description>Customize your sidebar</Popover.Description>
        </Popover.Header>
        <Select
          label='Variant'
          onChange={(e) => onChange({ ...value, variant: String(e) as Values['variant'] })}
          value={value.variant}
        >
          <Select.Item id='sidebar'>Sidebar</Select.Item>
          <Select.Item id='floating'>Floating</Select.Item>
          <Select.Item id='inset'>Inset</Select.Item>
        </Select>
        <Select
          label='Collapsible'
          onChange={(e) => onChange({ ...value, collapsible: String(e) as Values['collapsible'] })}
          value={value.collapsible}
        >
          <Select.Item id='icon'>Icon</Select.Item>
          <Select.Item id='offcanvas'>Offcanvas</Select.Item>
          <Select.Item id='none'>None</Select.Item>
        </Select>
      </Popover.Content>
    </Popover>
  )
}
