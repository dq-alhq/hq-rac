'use client'
import React from 'react'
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
import { DialogTrigger } from 'react-aria-components/Dialog'
import { tv } from 'tailwind-variants'

import { DialogContent } from './dialog'
import { Description, FieldError, Input, Label, fieldStyles } from './field'
import { PopoverContent } from './popover'
import { cx, focusRing } from './utils'

export interface ColorWheelProps extends Omit<AriaColorWheelProps, 'outerRadius' | 'innerRadius'> {}

export function ColorWheel(props: ColorWheelProps) {
  return (
    <AriaColorWheel {...props} outerRadius={100} innerRadius={74}>
      <ColorWheelTrack
        className='disabled:bg-neutral-300 dark:disabled:bg-neutral-800 forced-colors:disabled:bg-[GrayText]'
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

const thumbStyles = tv({
  base: 'top-[50%] left-[50%] box-border h-4.5 w-4.5 rounded-full border-2 border-white',
  variants: {
    isFocusVisible: {
      true: 'h-8 w-8',
    },
    isDragging: {
      true: 'bg-neutral-700 dark:bg-neutral-300 forced-colors:bg-[ButtonBorder]',
    },
    isDisabled: {
      true: 'border-neutral-300 bg-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 forced-colors:border-[GrayText] forced-colors:bg-[GrayText]',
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
      className={cx(props.className, 'box-border h-8 w-8 rounded-md border border-black/10')}
      style={({ color }) => ({
        background: `linear-gradient(${color}, ${color}),
          repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
      })}
    />
  )
}

const pickerStyles = tv({
  base: 'flex gap-1',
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

const itemStyles = tv({
  extend: focusRing,
  base: 'relative rounded-xs [-webkit-tap-highlight-color:transparent]',
})

export function ColorSwatchPickerItem(props: ColorSwatchPickerItemProps) {
  return (
    <AriaColorSwatchPickerItem {...props} className={itemStyles}>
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

const trackStyles = tv({
  base: 'group col-span-2 rounded-md',
  variants: {
    orientation: {
      horizontal: 'h-6 w-full',
      vertical: 'h-50 w-6',
    },
    isDisabled: {
      true: 'bg-neutral-300 dark:bg-neutral-800 forced-colors:bg-[GrayText]',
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
      className={cx(
        props.className,
        'grid-cols-[1fr_auto] flex-col items-center gap-2 font-sans orientation-horizontal:grid orientation-horizontal:w-56 orientation-vertical:flex',
      )}
    >
      <Label>{label}</Label>
      <SliderOutput className='text-sm font-medium text-neutral-500 dark:text-neutral-400 orientation-vertical:hidden' />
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

const buttonStyles = tv({
  extend: focusRing,
  base: 'flex cursor-default items-center gap-2 rounded-xs border-0 bg-transparent font-sans text-sm text-neutral-800 [-webkit-tap-highlight-color:transparent] dark:text-neutral-200',
})

export interface ColorPickerProps extends Omit<AriaColorPickerProps, 'children'> {
  label?: string
  children?: React.ReactNode
}

export function ColorPicker({ label, children, ...props }: ColorPickerProps) {
  return (
    <AriaColorPicker {...props}>
      <DialogTrigger>
        <Button className={buttonStyles}>
          <ColorSwatch />
          <span>{label}</span>
        </Button>
        <PopoverContent placement='bottom start'>
          <DialogContent className='flex flex-col gap-2'>
            {children || (
              <>
                <ColorArea colorSpace='hsb' xChannel='saturation' yChannel='brightness' />
                <ColorSlider colorSpace='hsb' channel='hue' />
                <ColorField label='Hex' />
              </>
            )}
          </DialogContent>
        </PopoverContent>
      </DialogTrigger>
    </AriaColorPicker>
  )
}

const inputStyles = tv({
  extend: focusRing,
  base: 'box-border min-h-9 rounded-lg border px-3 py-0 font-sans text-sm transition [-webkit-tap-highlight-color:transparent]',
  variants: {
    isFocused: fieldStyles.variants.isFocusWithin,
    isInvalid: fieldStyles.variants.isInvalid,
    isDisabled: fieldStyles.variants.isDisabled,
  },
})

export interface ColorFieldProps extends AriaColorFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
}

export function ColorField({ label, description, errorMessage, ...props }: ColorFieldProps) {
  return (
    <AriaColorField {...props} className={cx(props.className, 'flex flex-col gap-1 font-sans')}>
      {label && <Label>{label}</Label>}
      <Input className={inputStyles} />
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
      className={cx(
        props.className,
        'aspect-square w-full max-w-56 rounded-lg bg-neutral-300 dark:bg-neutral-800 forced-colors:bg-[GrayText]',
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
