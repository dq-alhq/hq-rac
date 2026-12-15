'use client'

import { IconLayoutSidebar } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'
import { Select } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Tooltip } from '@/components/ui/tooltip'

export interface Values {
  sticky?: boolean
  fluid?: boolean
  container?: boolean
  variant?: 'default' | 'floating' | 'inset'
}

interface Props {
  value: Values
  onChange: (value: Values) => void
}

export const NavbarControl = ({ value, onChange }: Props) => {
  return (
    <Popover>
      <Tooltip>
        <Button className='fixed top-28 right-0 z-50 rounded-r-none' size='icon' variant='destructive'>
          <IconLayoutSidebar />
        </Button>
        <Tooltip.Content placement='left top'>For Development only, Remove this on Production</Tooltip.Content>
      </Tooltip>
      <Popover.Content placement='left top'>
        <Popover.Header>
          <Popover.Title>Sidebar Control</Popover.Title>
          <Popover.Description>Customize your sidebar</Popover.Description>
        </Popover.Header>
        <Select
          label='Variant'
          onChange={(e) => onChange({ ...value, variant: String(e) as Values['variant'] })}
          value={value.variant}
        >
          <Select.Item id='default'>Default</Select.Item>
          <Select.Item id='floating'>Floating</Select.Item>
          <Select.Item id='inset'>Inset</Select.Item>
        </Select>
        <Switch
          isDisabled={value.variant === 'inset'}
          isSelected={value.sticky}
          onChange={(e) => onChange({ ...value, sticky: e })}
        >
          Sticky
        </Switch>
        <Switch isSelected={value.fluid} onChange={(e) => onChange({ ...value, fluid: e })}>
          Fluid Navbar
        </Switch>
        <Switch isSelected={value.container} onChange={(e) => onChange({ ...value, container: e })}>
          Container
        </Switch>
      </Popover.Content>
    </Popover>
  )
}
