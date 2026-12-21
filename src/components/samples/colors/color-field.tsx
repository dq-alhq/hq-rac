'use client'

import type { Key } from 'react-aria-components'

import { useState } from 'react'
import { type Color, type ColorChannel, type ColorSpace, parseColor } from 'react-aria-components/ColorField'

import { ColorField } from '@/components/ui/colors'
import { Tabs } from '@/components/ui/tabs'

export default () => {
  const [color, setColor] = useState<Color | null>(parseColor('hsl(0, 100%, 50%)'))
  const [space, setSpace] = useState<ColorSpace | 'hex'>('hsl')
  const [channels, setChannels] = useState<ColorChannel[]>(['hue', 'saturation', 'lightness'])

  const onSpaceChange = (e: Key) => {
    const colorSpace = e as ColorSpace
    setSpace(colorSpace)
    setChannels(
      colorSpace === 'rgb'
        ? ['red', 'green', 'blue']
        : colorSpace === 'hsl'
          ? ['hue', 'saturation', 'lightness']
          : ['hue', 'saturation', 'brightness'],
    )
  }
  return (
    <div className='flex w-full flex-col gap-4'>
      <Tabs selectedKey={space} onSelectionChange={onSpaceChange}>
        <Tabs.List variant='line' className='w-full'>
          <Tabs.Trigger id='hex'>HEX</Tabs.Trigger>
          <Tabs.Trigger id='rgb'>RGB</Tabs.Trigger>
          <Tabs.Trigger id='hsl'>HSL</Tabs.Trigger>
          <Tabs.Trigger id='hsb'>HSB</Tabs.Trigger>
        </Tabs.List>
      </Tabs>
      <div className='grid grid-cols-4 gap-1'>
        {space === 'hex' ? (
          <ColorField label='hex' className='col-span-3' onChange={setColor} value={color} />
        ) : (
          channels.map((channel) => (
            <ColorField
              key={channel}
              label={channel}
              onChange={setColor}
              value={color}
              colorSpace={space}
              channel={channel}
            />
          ))
        )}
        <ColorField label='alpha' onChange={setColor} value={color} channel='alpha' />
      </div>
      <pre className='rounded-lg border p-2 text-xs'>
        {JSON.stringify(space === 'hex' ? color?.toString('hexa') : color?.toFormat(space), null, 2)}
      </pre>
    </div>
  )
}
