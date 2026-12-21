'use client'

import { cn } from 'cn'
import { clampChroma, formatRgb, converter, formatHex, formatHex8, parse, toGamut, type Color } from 'culori'
import { useState, type ReactNode } from 'react'
import { Button } from 'react-aria-components/Button'
import {
  parseColor as ariaParseColor,
  type ColorChannel,
  type ColorSpace,
  type Color as AriaColor,
  ColorArea as AriaColorArea,
  type ColorAreaProps,
} from 'react-aria-components/ColorArea'
import {
  ColorField as AriaColorField,
  type ColorFieldProps as AriaColorFieldProps,
  type ValidationResult,
} from 'react-aria-components/ColorField'
import { ColorPicker as AriaColorPicker } from 'react-aria-components/ColorPicker'
import {
  ColorSlider as AriaColorSlider,
  type ColorSliderProps,
  SliderOutput,
  SliderTrack,
} from 'react-aria-components/ColorSlider'
import { ColorSwatch as AriaColorSwatch, type ColorSwatchProps } from 'react-aria-components/ColorSwatch'
import {
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem as AriaColorSwatchPickerItem,
  type ColorSwatchPickerItemProps,
  type ColorSwatchPickerProps,
} from 'react-aria-components/ColorSwatchPicker'
import { ColorThumb as AriaColorThumb, type ColorThumbProps } from 'react-aria-components/ColorThumb'
import {
  ColorWheel as AriaColorWheel,
  type ColorWheelProps as AriaColorWheelProps,
  ColorWheelTrack,
} from 'react-aria-components/ColorWheel'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { NumberField } from 'react-aria-components/NumberField'

import { Tabs } from '@/components/ui/tabs'

import { Description, FieldError, Group, Input, Label } from './field'
import { Popover } from './popover'

export interface ColorWheelProps extends Omit<AriaColorWheelProps, 'outerRadius' | 'innerRadius'> {}

function ColorWheel(props: ColorWheelProps) {
  return (
    <AriaColorWheel {...props} outerRadius={100} innerRadius={74}>
      <ColorWheelTrack
        className='disabled:bg-muted-foreground forced-colors:disabled:bg-[GrayText]'
        style={({ defaultStyle, isDisabled }) => ({
          ...defaultStyle,
          background: isDisabled
            ? undefined
            : `${defaultStyle.background}, repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
        })}
      />
      <ColorThumb />
    </AriaColorWheel>
  )
}

function ColorThumb(props: ColorThumbProps) {
  return (
    <AriaColorThumb
      {...props}
      style={({ defaultStyle, isDisabled }) => ({
        ...defaultStyle,
        backgroundColor: isDisabled ? undefined : defaultStyle.backgroundColor,
        boxShadow: 'inset 0 0 0 1px black',
      })}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'top-[50%] left-[50%] box-border size-4.5 rounded-full border-2 border-white transition',
          'data-disabled:opacity-50 data-dragging:ring-3 data-dragging:ring-ring data-focus-visible:size-6',
          className,
        ),
      )}
    />
  )
}

function ColorSwatch(props: ColorSwatchProps) {
  return (
    <AriaColorSwatch
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('box-border size-5 shrink-0 rounded-md border border-black/20 outline outline-white/80', className),
      )}
      style={({ color }) => ({
        background: `linear-gradient(${color}, ${color}),
          repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
      })}
    />
  )
}

function ColorSwatchPicker(props: ColorSwatchPickerProps) {
  return (
    <AriaColorSwatchPicker
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('flex gap-1 data-[layout=grid]:flex-wrap data-[layout=stack]:flex-col', className),
      )}
    />
  )
}

function ColorSwatchPickerItem(props: ColorSwatchPickerItemProps) {
  return (
    <AriaColorSwatchPickerItem
      {...props}
      className={cn(
        'relative rounded-md outline-hidden [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50',
        props.className,
      )}
    >
      {({ isSelected }) => (
        <>
          <ColorSwatch className={isSelected ? 'ring-2 ring-ring' : ''} />
          {isSelected && (
            <div className='absolute inset-s-1/2 top-1/2 box-border size-2 -translate-x-1/2 -translate-y-1/2 rounded-md border-2 border-black bg-white forced-color-adjust-none' />
          )}
        </>
      )}
    </AriaColorSwatchPickerItem>
  )
}

function ColorSlider(props: ColorSliderProps & { label?: string; showOutput?: boolean }) {
  return (
    <AriaColorSlider
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'grid-cols-[1fr_auto] flex-col items-center gap-2 data-[orientation=horizontal]:grid data-[orientation=horizontal]:w-full data-[orientation=vertical]:flex',
          className,
        ),
      )}
    >
      {props.label && <Label>{props.label}</Label>}
      {props.showOutput && (
        <SliderOutput className='text-sm font-medium text-muted-foreground data-[orientation=vertical]:hidden' />
      )}
      <SliderTrack
        className='group col-span-2 rounded-md data-disabled:opacity-50 data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:w-full data-[orientation=vertical]:min-h-50 data-[orientation=vertical]:w-3'
        style={({ defaultStyle, isDisabled }) => ({
          ...defaultStyle,
          background: isDisabled
            ? undefined
            : `${defaultStyle.background}, repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
        })}
      >
        <ColorThumb />
      </SliderTrack>
    </AriaColorSlider>
  )
}

function ColorArea(props: ColorAreaProps) {
  return (
    <AriaColorArea
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('aspect-square w-full rounded-lg bg-muted forced-colors:bg-[GrayText]', className),
      )}
      style={({ defaultStyle, isDisabled }) => ({
        ...defaultStyle,
        background: isDisabled ? undefined : defaultStyle.background,
      })}
    >
      <ColorThumb />
    </AriaColorArea>
  )
}

export interface ColorFieldProps extends AriaColorFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  prefix?: ReactNode
  suffix?: ReactNode
}

function ColorField({ label, description, errorMessage, ...props }: ColorFieldProps) {
  return (
    <AriaColorField
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring', className),
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix}
        <Input />
        {props.suffix}
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaColorField>
  )
}

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsb' | 'oklch'

const toRgb = converter('rgb')
const toHsl = converter('hsl')
const toHsv = converter('hsv') // HSB sama dengan HSV
const toOklch = converter('oklch')
// Memetakan warna OKLCH di luar sRGB agar tetap valid
const toSrgbGamut = toGamut('rgb', 'oklch')

const HSB_REGEX =
  /^hs[bv]a?\(\s*([+-]?[\d.]+)(?:deg)?(?:\s*,\s*|\s+)([\d.]+)%(?:\s*,\s*|\s+)([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

const round = (n: number | undefined, digits = 2) => Number((n ?? 0).toFixed(digits))

function parseColor(input: string): Color {
  const value = input.trim()
  const hsb = value.match(HSB_REGEX)

  if (hsb) {
    const [, h, s, b, a] = hsb
    const alpha = a === undefined ? 1 : a.endsWith('%') ? parseFloat(a) / 100 : Number(a)
    const color = {
      mode: 'hsv' as const,
      h: Number(h),
      s: clamp01(Number(s) / 100),
      v: clamp01(Number(b) / 100),
      alpha: clamp01(alpha),
    }

    if (Object.values(color).some((v) => Number.isNaN(v))) {
      throw new Error(`Format warna tidak valid: "${input}"`)
    }
    return color
  }

  const color = parse(value)
  if (!color) {
    throw new Error(`Format warna tidak valid: "${input}"`)
  }
  return color
}

export function formatColor(input: string, format: ColorFormat): string {
  const color = parseColor(input)
  const alpha = round(clamp01(color.alpha ?? 1))
  const isOpaque = alpha === 1
  const slashAlpha = isOpaque ? '' : ` / ${alpha}`

  if (format === 'oklch') {
    const { l, c, h } = toOklch(color)
    const chroma = round(c, 3)
    // Hue tidak bermakna untuk warna abu-abu
    const hue = chroma === 0 ? 0 : round(h)
    return `oklch(${round(l, 3)} ${chroma} ${hue}${slashAlpha})`
  }

  const rgb = toRgb(toSrgbGamut(color))

  switch (format) {
    case 'hex':
      return (isOpaque ? formatHex(rgb) : formatHex8(rgb)).toUpperCase()

    case 'rgb': {
      const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((v) => Math.round(clamp01(v) * 255))
      return isOpaque ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`
    }

    case 'hsl': {
      const { h, s, l } = toHsl(rgb)
      const body = `${round(h)}, ${round((s ?? 0) * 100)}%, ${round(l * 100)}%`
      return isOpaque ? `hsl(${body})` : `hsla(${body}, ${alpha})`
    }

    case 'hsb': {
      const { h, s, v } = toHsv(rgb)
      const body = `${round(h)}, ${round((s ?? 0) * 100)}%, ${round(v * 100)}%`
      return isOpaque ? `hsb(${body})` : `hsba(${body}, ${alpha})`
    }

    default:
      throw new Error(`Format output tidak didukung: ${format}`)
  }
}

export type Oklch = { l: number; c: number; h: number }

interface Props {
  defaultValue?: string
  defaultFormat?: ColorFormat
  onChange?: (value: string) => void
  trigger?: 'field' | 'swatch'
  label?: string
  children?: ReactNode
}

function ColorPicker({
  defaultValue = '#3b82f6',
  defaultFormat = 'hex',
  onChange,
  trigger = 'swatch',
  label,
  children,
}: Props) {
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

  function toAriaColor(value: string): AriaColor {
    const parsed = parse(value) ?? parse('#3b82f6')!
    return ariaParseColor(formatRgb(clampChroma(parsed, 'oklch')))
  }

  function readOklch(color: AriaColor): Oklch {
    const { l, c, h = 0 } = toOklch(color.toString('css'))!
    return { l: round(l, 3), c: round(c, 3), h: round(h, 2) }
  }

  const round = (v: number, d: number) => Number(v.toFixed(d))
  const [format, setFormat] = useState<ColorFormat>(defaultFormat)
  const [color, setColor] = useState(() => toAriaColor(defaultValue).toFormat(VIEWS[defaultFormat].space))
  const [oklch, setOklch] = useState(() => readOklch(color))

  const view = VIEWS[format]

  function formatColor(color: AriaColor, format: ColorFormat, oklch: Oklch): string {
    const alpha = round(color.getChannelValue('alpha'), 2)
    if (format === 'oklch') {
      const a = alpha < 1 ? ` / ${alpha}` : ''
      return `oklch(${oklch.l} ${oklch.c} ${oklch.h}${a})`
    }
    if (format === 'hex') return color.toString(alpha < 1 ? 'hexa' : 'hex')
    return color.toString(`${format}a`)
  }

  const update = (next: AriaColor, nextOklch = readOklch(next), nextFormat = format) => {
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
    const converted = ariaParseColor(css).toFormat(view.space).withChannelValue('alpha', color.getChannelValue('alpha'))
    update(converted, next)
  }

  const channels = format === 'hex' || format === 'oklch' ? [] : color.getColorChannels()

  return (
    <AriaColorPicker value={color} onChange={(c) => update(c)}>
      <Popover>
        {trigger === 'field' ? (
          <ColorField
            label={label}
            prefix={
              <Button className='ms-1 flex cursor-default items-center rounded-xs border-0 [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50'>
                <ColorSwatch />
              </Button>
            }
          />
        ) : (
          <Button className='flex cursor-default items-center gap-2 rounded-md border-0 bg-transparent p-1 text-sm text-foreground outline-hidden [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50'>
            <ColorSwatch />
            {label && <span>{label}</span>}
          </Button>
        )}
        <Popover.Content placement='bottom start'>
          <div className='grid gap-3 p-3'>
            {children || (
              <>
                <Tabs selectedKey={format} onSelectionChange={(key) => changeFormat(key as ColorFormat)}>
                  <Tabs.List className='w-full' items={FORMATS}>
                    {(item) => <Tabs.Trigger>{item.label}</Tabs.Trigger>}
                  </Tabs.List>
                </Tabs>
                <div className='flex gap-2'>
                  <ColorArea
                    colorSpace={view.space}
                    xChannel={view.x}
                    yChannel={view.y}
                    className='h-50 w-full rounded-md'
                  />

                  <ColorSlider
                    orientation='vertical'
                    colorSpace={view.space}
                    channel={view.slider}
                    aria-label={view.slider}
                  />

                  <ColorSlider orientation='vertical' channel='alpha' aria-label='alpha' />
                </div>

                <div className='flex items-center gap-2'>
                  <ColorSwatch />
                  <Group aria-label='Nilai warna' className='relative grid w-xs grid-cols-4 divide-x divide-input'>
                    {format === 'hex' && (
                      <AriaColorField className='col-span-3 overflow-hidden' aria-label='Hex'>
                        <Input />
                      </AriaColorField>
                    )}

                    {channels.map((channel) => (
                      <AriaColorField
                        key={`${format}-${channel}`}
                        colorSpace={view.space}
                        className='overflow-hidden'
                        channel={channel}
                        aria-label={color.getChannelName(channel, 'en-US')[0]}
                      >
                        <Input />
                      </AriaColorField>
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
                          className='overflow-hidden'
                          maxValue={max}
                          step={step}
                          formatOptions={{ maximumFractionDigits: 4, useGrouping: false }}
                          onChange={(v) => changeOklch(key, v)}
                          aria-label={key.toUpperCase()}
                        >
                          <Input />
                        </NumberField>
                      ))}
                    <AriaColorField className='overflow-hidden' channel='alpha' colorSpace={view.space} aria-label='A'>
                      <Input />
                    </AriaColorField>
                  </Group>
                </div>
              </>
            )}
          </div>
        </Popover.Content>
      </Popover>
    </AriaColorPicker>
  )
}

export {
  ColorWheel,
  ColorThumb,
  ColorSwatch,
  ColorSwatchPicker,
  ColorSwatchPickerItem,
  ColorSlider,
  ColorPicker,
  ColorField,
  ColorArea,
}
