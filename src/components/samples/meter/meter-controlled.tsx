import { useState } from 'react'

import { Meter } from '@/components/ui/meter'
import { Slider } from '@/components/ui/slider'

export default () => {
  const [value, setValue] = useState<number>(90)
  return (
    <>
      <Slider value={value} onChange={setValue} />
      <Meter value={value} />
    </>
  )
}
