'use client'

import { useState } from 'react'

import { ColorPicker } from '@/components/ui/colors'

export default () => {
  const [color, setColor] = useState<string>('#123456')
  return <ColorPicker label='Pick a Color' defaultValue={color} onChange={(v) => setColor(v)} />
}
