'use client'

import type { Key } from 'react-aria-components'

import { useState } from 'react'
import { type Color, type ColorChannel, type ColorSpace, parseColor } from 'react-aria-components/ColorField'

import { ColorSlider } from '@/components/ui/colors'
import { Tabs } from '@/components/ui/tabs'

export default () => {
  const [color, setColor] = useState<Color>(parseColor('hsl(0, 100%, 50%)'))
  const [space, setSpace] = useState<ColorSpace>('hsl')
  const [channels, setChannels] = useState<ColorChannel[]>(['hue', 'saturation', 'lightness', 'alpha'])

  const onSpaceChange = (e: Key) => {
    const colorSpace = e as ColorSpace
    setSpace(colorSpace)
    setChannels(
      colorSpace === 'rgb'
        ? ['red', 'green', 'blue', 'alpha']
        : colorSpace === 'hsl'
          ? ['hue', 'saturation', 'lightness', 'alpha']
          : ['hue', 'saturation', 'brightness', 'alpha'],
    )
  }
  return (
    <div className='flex w-full flex-col gap-4'>
      <Tabs selectedKey={space} onSelectionChange={onSpaceChange}>
        <Tabs.List variant='line' className='w-full'>
          <Tabs.Trigger id='rgb'>RGB</Tabs.Trigger>
          <Tabs.Trigger id='hsl'>HSL</Tabs.Trigger>
          <Tabs.Trigger id='hsb'>HSB</Tabs.Trigger>
        </Tabs.List>
      </Tabs>
      <div className='flex flex-col gap-2'>
        {channels.map((channel) => (
          <ColorSlider
            key={channel}
            label={channel}
            channel={channel}
            colorSpace={space}
            onChange={setColor}
            value={color}
          />
        ))}
      </div>
      <pre className='rounded-lg border p-2 text-xs'>{JSON.stringify(color?.toFormat(space), null, 2)}</pre>
    </div>
  )
}
