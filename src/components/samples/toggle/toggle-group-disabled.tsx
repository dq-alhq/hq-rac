import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react'

import { Toggle, ToggleGroup } from '@/components/ui/toggle'

export default () => {
  return (
    <div className='space-y-4'>
      <ToggleGroup isDisabled selectionMode='single' aria-label='Text style'>
        <Toggle id='left'>
          <IconAlignLeft />
        </Toggle>
        <Toggle id='center'>
          <IconAlignCenter />
        </Toggle>
        <Toggle id='right'>
          <IconAlignRight />
        </Toggle>
      </ToggleGroup>
      <ToggleGroup selectionMode='single' aria-label='Text style'>
        <Toggle id='left'>
          <IconAlignLeft />
        </Toggle>
        <Toggle isDisabled id='center'>
          <IconAlignCenter />
        </Toggle>
        <Toggle id='right'>
          <IconAlignRight />
        </Toggle>
      </ToggleGroup>
    </div>
  )
}
