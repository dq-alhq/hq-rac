import { IconSun } from '@tabler/icons-react'

import { Toggle } from '@/components/ui/toggle'

export default () => {
  return (
    <div className='flex gap-2'>
      <Toggle size='icon-xs'>
        <IconSun />
      </Toggle>
      <Toggle size='icon-sm'>
        <IconSun />
      </Toggle>
      <Toggle size='icon'>
        <IconSun />
      </Toggle>
      <Toggle size='icon-lg'>
        <IconSun />
      </Toggle>
    </div>
  )
}
