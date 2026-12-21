'use client'

import { useState } from 'react'

import { ColorField, ColorPicker, ColorSlider } from '@/components/ui/colors'

export default () => {
  const [color, setColor] = useState('#d231fa')
  return (
    <ColorPicker defaultValue={color} onChange={setColor}>
      <ColorSlider showOutput label='Hue' channel='hue' colorSpace='hsl' />
      <ColorSlider showOutput label='Saturation' channel='saturation' colorSpace='hsl' />
      <ColorSlider showOutput label='Lightness' channel='lightness' colorSpace='hsl' />
      <ColorField aria-label='Color' />
    </ColorPicker>
  )
}
