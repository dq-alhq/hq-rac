import { IconBold, IconItalic, IconUnderline } from '@tabler/icons-react'

import { Toggle, ToggleGroup } from '@/components/ui/toggle'

export default () => {
  return (
    <ToggleGroup selectionMode='multiple' aria-label='Text style'>
      <Toggle id='bold'>
        <IconBold />
      </Toggle>
      <Toggle id='italic'>
        <IconItalic />
      </Toggle>
      <Toggle id='underline'>
        <IconUnderline />
      </Toggle>
    </ToggleGroup>
  )
}
