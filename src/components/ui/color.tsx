'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { type ReactNode } from 'react'
import { Button } from 'react-aria-components/Button'
import { ColorArea as AriaColorArea, type ColorAreaProps as AriaColorAreaProps } from 'react-aria-components/ColorArea'
import {
  ColorField as AriaColorField,
  type ColorFieldProps as AriaColorFieldProps,
  type ValidationResult,
} from 'react-aria-components/ColorField'
import {
  ColorPicker as AriaColorPicker,
  type ColorPickerProps as AriaColorPickerProps,
} from 'react-aria-components/ColorPicker'
import {
  ColorSlider as AriaColorSlider,
  type ColorSliderProps as AriaColorSliderProps,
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

import { Description, FieldError, Input, Label } from './field'
import { Popover, PopoverContent } from './popover'

export interface ColorWheelProps extends Omit<AriaColorWheelProps, 'outerRadius' | 'innerRadius'> {}

export function ColorWheel(props: ColorWheelProps) {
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

const thumbStyles = cva('top-[50%] left-[50%] box-border size-4.5 rounded-full border-2 border-ring', {
  variants: {
    isFocusVisible: {
      true: 'size-8',
    },
    isDragging: {
      true: 'ring-3 ring-ring/50 forced-colors:bg-[ButtonBorder]',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:border-[GrayText] forced-colors:bg-[GrayText]',
    },
  },
})

export function ColorThumb(props: ColorThumbProps) {
  return (
    <AriaColorThumb
      {...props}
      style={({ defaultStyle, isDisabled }) => ({
        ...defaultStyle,
        backgroundColor: isDisabled ? undefined : defaultStyle.backgroundColor,
        boxShadow: '0 0 0 1px black, inset 0 0 0 1px black',
      })}
      className={thumbStyles}
    />
  )
}

export function ColorSwatch(props: ColorSwatchProps) {
  return (
    <AriaColorSwatch
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('box-border size-8 rounded-md border border-black/10', className),
      )}
      style={({ color }) => ({
        background: `linear-gradient(${color}, ${color}),
          repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
      })}
    />
  )
}

const pickerStyles = cva('flex gap-1', {
  variants: {
    layout: {
      stack: 'flex-col',
      grid: 'flex-wrap',
    },
  },
})

export function ColorSwatchPicker({ children, ...props }: Omit<ColorSwatchPickerProps, 'layout'>) {
  return (
    <AriaColorSwatchPicker
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        pickerStyles({ ...renderProps, className }),
      )}
    >
      {children}
    </AriaColorSwatchPicker>
  )
}

export function ColorSwatchPickerItem(props: ColorSwatchPickerItemProps) {
  return (
    <AriaColorSwatchPickerItem
      {...props}
      className={cn(
        'relative rounded-xs [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50',
        props.className,
      )}
    >
      {({ isSelected }) => (
        <>
          <ColorSwatch />
          {isSelected && (
            <div className='absolute top-0 left-0 box-border h-full w-full rounded-md border-2 border-black outline-2 -outline-offset-4 outline-white forced-color-adjust-none dark:border-white dark:outline-black' />
          )}
        </>
      )}
    </AriaColorSwatchPickerItem>
  )
}

const trackStyles = cva('group col-span-2 rounded-md', {
  variants: {
    orientation: {
      horizontal: 'h-6 w-full',
      vertical: 'h-50 w-6',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:bg-[GrayText]',
    },
  },
})

interface ColorSliderProps extends AriaColorSliderProps {
  label?: string
}

export function ColorSlider({ label, ...props }: ColorSliderProps) {
  return (
    <AriaColorSlider
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'grid-cols-[1fr_auto] flex-col items-center gap-2 data-[orientation=horizontal]:grid data-[orientation=horizontal]:max-w-full data-[orientation=vertical]:flex',
          className,
        ),
      )}
    >
      <Label>{label}</Label>
      <SliderOutput className='text-sm font-medium text-muted-foreground data-[orientation=vertical]:hidden' />
      <SliderTrack
        className={trackStyles}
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

export interface ColorPickerProps extends Omit<AriaColorPickerProps, 'children'> {
  label?: string
  children?: ReactNode
}

export function ColorPicker({ label, children, ...props }: ColorPickerProps) {
  return (
    <AriaColorPicker {...props}>
      <Popover>
        <Button className='flex cursor-default items-center gap-2 rounded-xs border-0 bg-transparent text-sm text-foreground [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50'>
          <ColorSwatch />
          <span>{label}</span>
        </Button>
        <PopoverContent placement='bottom start'>
          {children || (
            <>
              <ColorArea colorSpace='hsb' xChannel='saturation' yChannel='brightness' />
              <ColorSlider colorSpace='hsb' channel='hue' />
              <ColorField label='Hex' />
            </>
          )}
        </PopoverContent>
      </Popover>
    </AriaColorPicker>
  )
}

export interface ColorFieldProps extends AriaColorFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
}

export function ColorField({ label, description, errorMessage, ...props }: ColorFieldProps) {
  return (
    <AriaColorField
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
          className,
        ),
      )}
    >
      {label && <Label>{label}</Label>}
      <Input />
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaColorField>
  )
}

export interface ColorAreaProps extends AriaColorAreaProps {}

export function ColorArea(props: ColorAreaProps) {
  return (
    <AriaColorArea
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('aspect-square w-full max-w-56 rounded-lg bg-muted forced-colors:bg-[GrayText]', className),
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
