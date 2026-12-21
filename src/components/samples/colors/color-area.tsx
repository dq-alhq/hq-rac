'use client'

import type { Key } from 'react-aria-components/Collection'
import type { ColorChannel } from 'react-aria-components/ColorArea'

import { useState } from 'react'
import { type ColorSpace, parseColor } from 'react-aria-components/ColorArea'

import { ColorArea, ColorSlider } from '@/components/ui/colors'
import { Select } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'

const RGBchannels = ['red', 'green', 'blue'].map((channel) => ({ channel }))
const HSLchannels = ['hue', 'saturation', 'lightness'].map((channel) => ({ channel }))
const HSBchannels = ['hue', 'saturation', 'brightness'].map((channel) => ({ channel }))

export default () => {
  const [color, setColor] = useState(parseColor('hsl(0, 100%, 50%)'))
  const [space, setSpace] = useState<ColorSpace>('rgb')
  const [xChannel, setXChannel] = useState<Key | null>(space === 'rgb' ? 'red' : 'hue')
  const [yChannel, setYChannel] = useState<Key | null>(space === 'rgb' ? 'green' : 'saturation')
  const [sliderChannel, setSliderChannel] = useState<Key | null>(
    space === 'rgb' ? 'blue' : space === 'hsl' ? 'lightness' : 'brightness',
  )

  const onSpaceChange = (v: Key) => {
    const colorSpace = v as ColorSpace
    setSpace(colorSpace)
    setXChannel(colorSpace === 'rgb' ? 'red' : 'hue')
    setYChannel(colorSpace === 'rgb' ? 'green' : 'saturation')
    setSliderChannel(colorSpace === 'rgb' ? 'blue' : colorSpace === 'hsl' ? 'lightness' : 'brightness')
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
      <div className='grid w-full gap-2 lg:grid-cols-3'>
        <Select
          label='X Channel'
          className='w-full'
          onChange={(v) => setXChannel(v)}
          value={xChannel}
          items={space === 'rgb' ? RGBchannels : space === 'hsl' ? HSLchannels : HSBchannels}
        >
          {(item) => <Select.Item id={item.channel}>{item.channel}</Select.Item>}
        </Select>
        <Select
          label='Y Channel'
          className='w-full'
          onChange={(v) => setYChannel(v)}
          value={yChannel}
          items={space === 'rgb' ? RGBchannels : space === 'hsl' ? HSLchannels : HSBchannels}
        >
          {(item) => <Select.Item id={item.channel}>{item.channel}</Select.Item>}
        </Select>
        <Select
          label='Slider Channel'
          className='w-full'
          onChange={(v) => setSliderChannel(v)}
          value={sliderChannel}
          items={space === 'rgb' ? RGBchannels : space === 'hsl' ? HSLchannels : HSBchannels}
        >
          {(item) => <Select.Item id={item.channel}>{item.channel}</Select.Item>}
        </Select>
      </div>
      <div className='flex items-center justify-center gap-2'>
        <ColorArea
          className='h-50'
          colorSpace={space}
          onChange={setColor}
          value={color}
          xChannel={xChannel as ColorChannel}
          yChannel={yChannel as ColorChannel}
        />
        <ColorSlider
          orientation='vertical'
          channel={sliderChannel as ColorChannel}
          colorSpace={space}
          value={color}
          onChange={setColor}
        />
        <ColorSlider orientation='vertical' channel={'alpha'} colorSpace={space} value={color} onChange={setColor} />
      </div>
      <pre className='rounded-lg border p-2 text-xs'>{JSON.stringify(color?.toFormat(space), null, 2)}</pre>
    </div>
  )
}
