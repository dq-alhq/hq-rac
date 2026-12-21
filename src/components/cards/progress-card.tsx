import { useState } from 'react'

import { Card } from '../ui/card'
import { Meter } from '../ui/meter'
import { ProgressBar } from '../ui/progress'
import { Slider } from '../ui/slider'

export const ProgressCard = () => {
  const [value, setValue] = useState(40)
  return (
    <Card>
      <Card.Content className='space-y-4'>
        <Slider aria-label='Slider' value={value} onChange={setValue} />
        <ProgressBar value={value} label='Progress' showOutput />
        <Meter value={value} label='Meter' showOutput />
      </Card.Content>
    </Card>
  )
}
