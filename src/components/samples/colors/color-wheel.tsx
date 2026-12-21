'use client'

import { useState } from 'react'
import { parseColor } from 'react-aria-components/ColorArea'

import { ColorWheel } from '@/components/ui/colors'

export default () => {
  const [color, setColor] = useState(parseColor('hsl(0, 100%, 50%)'))

  return (
    <div className='flex w-full flex-row items-center justify-center gap-4'>
      <ColorWheel className='absolute inset-0' value={color} onChange={setColor} />

      <pre className='w-32 rounded-lg border p-2 text-xs'>{JSON.stringify(color.toFormat('rgb'), null, 2)}</pre>
    </div>
  )
}
