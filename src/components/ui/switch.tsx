'use client'
import React from 'react'
import { SwitchField, SwitchButton, type SwitchFieldProps, type ValidationResult } from 'react-aria-components/Switch'
import { tv } from 'tailwind-variants'

import { Description, FieldError } from './field'
import { cx, focusRing } from './utils'

export interface SwitchProps extends Omit<SwitchFieldProps, 'children'> {
  children: React.ReactNode
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
}

const track = tv({
  extend: focusRing,
  base: 'box-border inline-flex h-4.5 w-8 shrink-0 items-center rounded-full border border-input shadow-inner transition group-hover:border-ring',
  variants: {
    isSelected: {
      false: 'bg-input group-pressed:bg-primary/10 dark:bg-input/30 forced-colors:bg-[GrayText]!',
      true: 'bg-primary group-pressed:bg-primary/80 forced-colors:bg-[Highlight]!',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:border-[GrayText]',
    },
  },
})

const handle = tv({
  base: 'size-4 transform rounded-full bg-primary-foreground outline-1 -outline-offset-1 outline-transparent transition',
  variants: {
    isSelected: {
      false: 'translate-x-0',
      true: 'translate-x-full',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:outline-[GrayText]',
    },
  },
})

export function Switch({ children, ...props }: SwitchProps) {
  return (
    <SwitchField {...props} className='group flex flex-col gap-1'>
      <SwitchButton
        className={cx(
          props.className,
          'group relative flex items-center gap-2 text-sm transition [-webkit-tap-highlight-color:transparent] disabled:opacity-50 forced-colors:disabled:text-[GrayText]',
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
