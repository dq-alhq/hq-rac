import { IconBold, IconItalic, IconUnderline } from '@tabler/icons-react'

import { ToggleGroup } from '@/components/ui/toggle'

export default () => {
  return (
    <ToggleGroup defaultSelectedKeys={['bold', 'italic']} orientation='vertical' selectionMode='multiple'>
      <ToggleGroup.Item aria-label='Toggle bold' id='bold'>
        <IconBold />
      </ToggleGroup.Item>
      <ToggleGroup.Item aria-label='Toggle italic' id='italic'>
        <IconItalic />
      </ToggleGroup.Item>
      <ToggleGroup.Item aria-label='Toggle underline' id='underline'>
        <IconUnderline />
      </ToggleGroup.Item>
    </ToggleGroup>
  )
}
