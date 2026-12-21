import { useState } from 'react'

import { ProgressBar, ProgressCircle } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'

export default () => {
  const [value, setValue] = useState<number>(90)
  return (
    <div className='flex w-full flex-col gap-4'>
      <Slider value={value} onChange={setValue} />
      <div className='flex items-center gap-4'>
        <ProgressBar value={value} showOutput />
        <ProgressCircle value={value} showOutput />
      </div>
    </div>
  )
}
