import { useState } from 'react'

import { ColorPicker, formatColor } from '@/components/ui/colors'

export default () => {
  const [color, setColor] = useState('#3b82f6')
  return (
    <div className='w-full space-y-4'>
      <ColorPicker defaultValue={color} onChange={setColor} />
      <dl className='mt-2 grid w-full grid-cols-[90px_auto] gap-2 rounded-lg border p-2 font-mono text-sm'>
        <dt>HEX</dt>
        <dd>{formatColor(color, 'hex')}</dd>
        <dt>RGB</dt>
        <dd>{formatColor(color, 'rgb')}</dd>
        <dt>HSL</dt>
        <dd>{formatColor(color, 'hsl')}</dd>
        <dt>HSB</dt>
        <dd>{formatColor(color, 'hsb')}</dd>
        <dt>OKLCH</dt>
        <dd>{formatColor(color, 'oklch')}</dd>
      </dl>
    </div>
  )
}
