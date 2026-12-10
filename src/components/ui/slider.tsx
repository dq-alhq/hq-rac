'use client'
import {
  Slider as AriaSlider,
  type SliderProps as AriaSliderProps,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  SliderFill,
} from 'react-aria-components/Slider'
import { tv } from 'tailwind-variants'

import { Label } from './field'
import { cx, focusRing } from './utils'

const trackStyles = tv({
  base: 'relative rounded-lg',
  variants: {
    orientation: {
      horizontal: 'h-1 w-full',
      vertical: 'ml-[50%] h-full w-1 translate-x-[-50%]',
    },
    isDisabled: {
      false: 'bg-input forced-colors:bg-[ButtonBorder]',
      true: 'opacity-50 forced-colors:bg-[ButtonBorder]',
    },
  },
})

const fillStyles = tv({
  base: 'rounded-lg',
  variants: {
    isDisabled: {
      false: 'bg-blue-500 forced-colors:bg-[Highlight]',
      true: 'bg-neutral-300 dark:bg-neutral-600 forced-colors:bg-[GrayText]',
    },
  },
})

const thumbStyles = tv({
  extend: focusRing,
  base: 'size-3 rounded-lg border border-ring bg-white transition-[color,box-shadow] group-orientation-horizontal:mt-3 group-orientation-vertical:ml-1.5',
  variants: {
    isHovered: {
      true: 'ring-2 ring-ring/50 forced-colors:bg-[Highlight]',
    },
    isDragging: {
      true: 'ring-3 ring-ring/50 forced-colors:bg-[ButtonBorder]',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:border-[GrayText]',
    },
  },
})

export interface SliderProps<T> extends AriaSliderProps<T> {
  /** Label for the slider. */
  label?: string
  /** Aria labels for each thumb. */
  thumbLabels?: string[]
  /**
   * The offset from which to start the fill.
   *
   * @default 0
   */
  fillOffset?: number
  showOutput?: boolean
}

export function Slider<T extends number | number[]>({ label, thumbLabels, fillOffset, ...props }: SliderProps<T>) {
  return (
    <AriaSlider
      {...props}
      className={cx(
        props.className,
        'grid-cols-[1fr_auto] flex-col items-center gap-2 orientation-horizontal:grid orientation-horizontal:w-full orientation-vertical:flex',
      )}
    >
      {label && <Label>{label}</Label>}
      {props.showOutput && (
        <SliderOutput
          className={'ms-auto text-sm text-muted-foreground orientation-vertical:hidden ' + (!label ? '-me-2' : '')}
        />
      )}
      <SliderTrack className='group col-span-2 flex items-center orientation-horizontal:h-5 orientation-vertical:h-38 orientation-vertical:w-5'>
        {({ state, ...renderProps }) => (
          <>
            <div className={trackStyles(renderProps)}>
              <SliderFill offset={fillOffset} className={fillStyles(renderProps)} />
            </div>
            {state.values.map((_, i) => (
              <SliderThumb key={i} index={i} aria-label={thumbLabels?.[i]} className={thumbStyles} />
            ))}
          </>
        )}
      </SliderTrack>
    </AriaSlider>
  )
}
