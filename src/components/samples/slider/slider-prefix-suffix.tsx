import { IconVolume, IconVolume4 } from '@tabler/icons-react'

import { Slider } from '@/components/ui/slider'

export default () => {
  return (
    <div className='flex w-full items-end gap-2'>
      <IconVolume4 size={20} />
      <Slider label='Volume' showOutput />
      <IconVolume size={20} />
    </div>
  )
}
