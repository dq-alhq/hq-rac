'use client'

import { useState } from 'react'

import { Slider } from '@/components/ui/slider'

export default () => {
  const [temperature, setTemperature] = useState<number>(31)
  const [saturation, setSaturation] = useState([21, 86])
  return (
    <div className='space-y-6'>
      <Slider
        label='Temperature'
        showOutput
        value={temperature}
        onChange={(v) => setTemperature(v as number)}
        defaultValue={20}
      />
      <p>Current temperature: {temperature ?? '-'}</p>
      <Slider label='Saturation' showOutput value={saturation} onChange={(v) => setSaturation(v as number[])} />
      <p>Current saturation: {saturation?.join('-') ?? '-'}</p>
    </div>
  )
}
