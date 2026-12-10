import { useState } from 'react'

import { ProgressBar, ProgressCircle } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'

export default () => {
  const [value, setValue] = useState<number>(90)
  return (
    <>
      <Slider value={value} onChange={setValue} />
      <div className='flex items-center gap-4'>
        <ProgressBar value={value} />
        <ProgressCircle value={value} />
      </div>
    </>
  )
}
