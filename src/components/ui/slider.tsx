'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Slider as AriaSlider,
  type SliderProps as AriaSliderProps,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  SliderFill,
} from 'react-aria-components/Slider'

import { Label } from './field'

const trackStyles = cva('relative rounded-lg', {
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

const fillStyles = cva('rounded-lg', {
  variants: {
    isDisabled: {
      false: 'bg-primary forced-colors:bg-[Highlight]',
      true: 'opacity-50 forced-colors:bg-[GrayText]',
    },
  },
})

const thumbStyles = cva(
  'size-3 rounded-lg border border-ring bg-white transition-[color,box-shadow] group-data-[orientation=horizontal]:mt-3 group-data-[orientation=vertical]:ml-2.5 focus-visible:ring-2 focus-visible:ring-ring/50',
  {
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
  },
)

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
      className={composeRenderProps(props.className, (className) =>
        cn(
          'grid-cols-[1fr_auto] flex-col items-center gap-2 data-[orientation=horizontal]:grid data-[orientation=horizontal]:w-full data-[orientation=vertical]:flex',
          className,
        ),
      )}
    >
      {label && <Label>{label}</Label>}
      {props.showOutput && props.orientation !== 'vertical' && (
        <SliderOutput
          className={
            'ms-auto text-sm text-muted-foreground data-[orientation=vertical]:hidden ' + (!label ? '-me-2' : '')
          }
        />
      )}
      <SliderTrack className='group col-span-2 flex items-center data-[orientation=horizontal]:h-5 data-[orientation=vertical]:h-38 data-[orientation=vertical]:w-5'>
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
      {props.showOutput && props.orientation === 'vertical' && (
        <SliderOutput className='mx-auto text-sm text-muted-foreground' />
      )}
    </AriaSlider>
  )
}
