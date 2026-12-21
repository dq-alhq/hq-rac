import { useState } from 'react'

import { Meter } from '@/components/ui/meter'
import { Slider } from '@/components/ui/slider'

export default () => {
  const [value, setValue] = useState<number>(90)
  return (
    <div className='w-full space-y-4'>
      <Slider value={value} onChange={setValue} />
      <Meter value={value} />
    </div>
  )
}
