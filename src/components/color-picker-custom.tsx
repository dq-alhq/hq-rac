import { clampChroma, converter, formatHex, formatRgb, parse } from 'culori'
import { useState } from 'react'
import {
  ColorField,
  ColorPicker,
  NumberField,
  parseColor,
  type Color,
  type ColorChannel,
  type ColorSpace,
} from 'react-aria-components'

import { ColorArea, ColorSwatch, ColorSlider } from './ui/colors'
import { Group, Input } from './ui/field'
import { Tabs } from './ui/tabs'

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsb' | 'oklch'
type Oklch = { l: number; c: number; h: number }

const FORMATS: { id: ColorFormat; label: string }[] = [
  { id: 'hex', label: 'HEX' },
  { id: 'rgb', label: 'RGB' },
  { id: 'hsl', label: 'HSL' },
  { id: 'hsb', label: 'HSB' },
  { id: 'oklch', label: 'OKLCH' },
]

const VIEWS: Record<
  ColorFormat,
  {
    space: ColorSpace
    x: ColorChannel
    y: ColorChannel
    slider: ColorChannel
  }
> = {
  hex: { space: 'hsb', x: 'saturation', y: 'brightness', slider: 'hue' },
  rgb: { space: 'rgb', x: 'blue', y: 'green', slider: 'red' },
  hsl: { space: 'hsl', x: 'saturation', y: 'lightness', slider: 'hue' },
  hsb: { space: 'hsb', x: 'saturation', y: 'brightness', slider: 'hue' },
  oklch: { space: 'hsb', x: 'saturation', y: 'brightness', slider: 'hue' },
}

const toOklch = converter('oklch')
const round = (v: number, d: number) => Number(v.toFixed(d))

/** String CSS/OKLCH/HEX apa pun menjadi Color milik React Aria (gamut sRGB). */
function toAriaColor(value: string): Color {
  const parsed = parse(value) ?? parse('#3b82f6')!
  // Turunkan chroma bila di luar sRGB, supaya hue dan lightness tetap terjaga
  return parseColor(formatRgb(clampChroma(parsed, 'oklch')))
}

function readOklch(color: Color): Oklch {
  const { l, c, h = 0 } = toOklch(color.toString('css'))!
  return { l: round(l, 3), c: round(c, 3), h: round(h, 2) }
}

function formatColor(color: Color, format: ColorFormat, oklch: Oklch): string {
  const alpha = round(color.getChannelValue('alpha'), 2)
  if (format === 'oklch') {
    const a = alpha < 1 ? ` / ${alpha}` : ''
    return `oklch(${oklch.l} ${oklch.c} ${oklch.h}${a})`
  }
  if (format === 'hex') return color.toString(alpha < 1 ? 'hexa' : 'hex')
  return color.toString(`${format}a`)
}

interface Props {
  defaultValue?: string
  defaultFormat?: ColorFormat
  onChange?: (value: string) => void
}

export function ColorPickerCustom({ defaultValue = '#3b82f6', defaultFormat = 'hex', onChange }: Props) {
  const [format, setFormat] = useState<ColorFormat>(defaultFormat)
  const [color, setColor] = useState(() => toAriaColor(defaultValue).toFormat(VIEWS[defaultFormat].space))
  // Disimpan terpisah supaya angka yang diketik tidak bergeser karena pembulatan
  const [oklch, setOklch] = useState(() => readOklch(color))
  const view = VIEWS[format]

  const update = (next: Color, nextOklch = readOklch(next), nextFormat = format) => {
    setColor(next)
    setOklch(nextOklch)
    onChange?.(formatColor(next, nextFormat, nextOklch))
  }

  const changeFormat = (next: ColorFormat) => {
    const converted = color.toFormat(VIEWS[next].space)
    setFormat(next)
    update(converted, oklch, next)
  }

  const changeOklch = (key: keyof Oklch, value: number) => {
    if (Number.isNaN(value)) return
    const next = { ...oklch, [key]: value }
    const css = formatHex(clampChroma({ mode: 'oklch', ...next }, 'oklch'))
    const converted = parseColor(css).toFormat(view.space).withChannelValue('alpha', color.getChannelValue('alpha'))
    update(converted, next)
  }

  const channels = format === 'hex' || format === 'oklch' ? [] : color.getColorChannels()

  return (
    <ColorPicker value={color} onChange={(c) => update(c)}>
      <div className='flex flex-col gap-3 rounded-lg border bg-popover p-3 text-popover-foreground'>
        <Tabs selectedKey={format} onSelectionChange={(key) => changeFormat(key as ColorFormat)}>
          <Tabs.List className='w-full' items={FORMATS}>
            {(item) => <Tabs.Trigger>{item.label}</Tabs.Trigger>}
          </Tabs.List>
        </Tabs>
        <ColorArea colorSpace={view.space} xChannel={view.x} yChannel={view.y} className='h-44 w-full rounded-md' />

        <ColorSlider colorSpace={view.space} channel={view.slider} aria-label={view.slider} />

        <ColorSlider channel='alpha' aria-label='alpha' />

        <div className='flex items-center gap-2'>
          <ColorSwatch />
          <Group aria-label='Nilai warna' className='grid w-full grid-cols-4 divide-x divide-input'>
            {format === 'hex' && (
              <ColorField className='col-span-3' aria-label='Hex'>
                <Input />
              </ColorField>
            )}

            {channels.map((channel) => (
              <ColorField
                key={`${format}-${channel}`}
                colorSpace={view.space}

                channel={channel}
                aria-label={color.getChannelName(channel, 'en-US')[0]}
              >
                <Input />
              </ColorField>
            ))}

            {format === 'oklch' &&
              (
                [
                  ['l', 1, 0.001],
                  ['c', 0.4, 0.001],
                  ['h', 360, 0.01],
                ] as const
              ).map(([key, max, step]) => (
                <NumberField
                  key={key}
                  value={oklch[key]}
                  minValue={0}
                  maxValue={max}
                  step={step}
                  formatOptions={{ maximumFractionDigits: 4, useGrouping: false }}
                  onChange={(v) => changeOklch(key, v)}
                  aria-label={key.toUpperCase()}
                >
                  <Input />
                </NumberField>
              ))}
            <ColorField channel='alpha' colorSpace={view.space} aria-label='A'>
              <Input />
            </ColorField>
          </Group>
        </div>
      </div>
    </ColorPicker>
  )
}
