'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { SwitchField, SwitchButton, type SwitchFieldProps, type ValidationResult } from 'react-aria-components/Switch'

import { Description, FieldError } from './field'

export interface SwitchProps extends Omit<SwitchFieldProps, 'children'> {
  children?: React.ReactNode
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
}

const track = cva(
  'box-border inline-flex h-4.5 w-8 shrink-0 items-center rounded-full border border-input shadow-inner transition group-hover:border-ring group-data-focus-visible:ring-2 group-data-focus-visible:ring-ring/50',
  {
    variants: {
      isInvalid: {
        true: 'border-destructive! bg-destructive/20! dark:border-destructive! dark:bg-destructive/20!',
      },
      isSelected: {
        false: 'bg-input group-data-pressed:bg-primary/10 dark:bg-input/30 forced-colors:bg-[GrayText]!',
        true: 'bg-primary group-data-pressed:bg-primary/80 forced-colors:bg-[Highlight]!',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:border-[GrayText]',
      },
    },
  },
)

const handle = cva(
  'size-4 transform rounded-full bg-white outline-1 -outline-offset-1 outline-transparent transition group-data-invalid:bg-destructive',
  {
    variants: {
      isSelected: {
        false: 'translate-x-0',
        true: 'translate-x-full',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:outline-[GrayText]',
      },
    },
  },
)

export function Switch({ children, ...props }: SwitchProps) {
  return (
    <SwitchField {...props} className='group flex flex-col gap-1'>
      <SwitchButton
        className={composeRenderProps(props.className, (className) =>
          cn(
            'group relative flex items-center gap-2 text-sm transition [-webkit-tap-highlight-color:transparent] disabled:opacity-50 forced-colors:disabled:text-[GrayText]',
            className,
          ),
        )}
      >
        {(renderProps) => (
          <>
            <div className={track(renderProps)}>
              <span className={handle(renderProps)} />
            </div>
            {children}
          </>
        )}
      </SwitchButton>
      {props.description && <Description>{props.description}</Description>}
      <FieldError>{props.errorMessage}</FieldError>
    </SwitchField>
  )
}
