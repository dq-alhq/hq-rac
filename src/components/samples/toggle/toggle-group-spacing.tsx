import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react'

import { Toggle, ToggleGroup } from '@/components/ui/toggle'

export default () => {
  return (
    <ToggleGroup className='gap-0' aria-label='Text style'>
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
  )
}
