'use client'

import { useState } from 'react'

import { ColorArea, ColorField, ColorPicker, ColorSlider } from '@/components/ui/colors'

export default () => {
  const [color, setColor] = useState('#123456')
  return (
    <ColorPicker defaultValue={color} onChange={setColor} label={color?.toString()}>
      <ColorArea className='w-full' colorSpace='hsl' xChannel='hue' yChannel='lightness' />
      <ColorSlider channel='saturation' colorSpace='hsl' />
      <ColorField aria-label='Color' />
    </ColorPicker>
  )
}
