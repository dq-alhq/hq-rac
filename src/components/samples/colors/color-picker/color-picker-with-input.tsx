'use client'

import { useState } from 'react'

import { ColorPicker } from '@/components/ui/colors'

export default () => {
  const [color, setColor] = useState('#123456')
  return <ColorPicker onChange={setColor} defaultValue={color} trigger='field' />
}
