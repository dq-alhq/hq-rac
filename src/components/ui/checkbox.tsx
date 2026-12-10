'use client'
import { IconCheck, IconMinus } from '@tabler/icons-react'
import React from 'react'
import { type ReactNode } from 'react'
import {
  CheckboxField,
  CheckboxButton,
  type CheckboxFieldProps,
  type ValidationResult,
} from 'react-aria-components/Checkbox'
import {
  CheckboxGroup as AriaCheckboxGroup,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
} from 'react-aria-components/CheckboxGroup'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { tv } from 'tailwind-variants'

import { Description, FieldError, Label } from './field'
import { cx } from './utils'
import { focusRing } from './utils'

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, 'children'> {
  label?: string
  children?: ReactNode
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  orientation?: 'horizontal' | 'vertical'
}

export function CheckboxGroup(props: CheckboxGroupProps) {
  return (
    <AriaCheckboxGroup
      data-orientation={props.orientation ?? 'vertical'}
      {...props}
      className={cx(props.className, 'group flex flex-col gap-1')}
    >
      <Label>{props.label}</Label>
      <div className='flex gap-2 group-orientation-horizontal:gap-4 group-orientation-vertical:flex-col'>
        {props.children}
      </div>
      {props.description && <Description>{props.description}</Description>}
      <FieldError>{props.errorMessage}</FieldError>
    </AriaCheckboxGroup>
  )
}

const checkboxStyles = tv({
  base: 'group/checkbox relative flex items-center gap-2 text-sm [-webkit-tap-highlight-color:transparent]',
  variants: {
    isDisabled: {
      false:
        'text-foreground invalid:text-destructive forced-colors:text-[ButtonText] forced-colors:invalid:text-[Mark]',
      true: 'pointer-events-none opacity-50',
    },
  },
})
const boxStyles = tv({
  extend: focusRing,
  base: 'box-border flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--radius)-5px)] border transition',
  variants: {
    isSelected: {
      false:
        'border-input bg-transparent group-hover/checkbox:border-ring group-hover/checkbox:bg-accent/10 dark:border-input dark:bg-input/30 dark:group-hover/checkbox:bg-accent/30',
      true: 'border-accent bg-accent forced-colors:[--color:Highlight]!',
    },
    isInvalid: {
      true: 'border-destructive dark:border-destructive forced-colors:[--color:Mark]!',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:[--color:GrayText]!',
    },
  },
})

const iconStyles = 'size-3.5 text-accent-foreground pointer-events-none'

interface CheckboxProps extends CheckboxFieldProps {
  children?: React.ReactNode
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
}

export function Checkbox(props: CheckboxProps) {
  return (
    <CheckboxField {...props} className='group flex flex-col gap-0.5'>
      <CheckboxButton
        className={composeRenderProps(props.className, (className, renderProps) =>
          checkboxStyles({ ...renderProps, className }),
        )}
      >
        {composeRenderProps(props.children, (children, { isSelected, isIndeterminate, ...renderProps }) => (
          <>
            <div slot='box' className={boxStyles({ isSelected: isSelected || isIndeterminate, ...renderProps })}>
              {isIndeterminate ? (
                <IconMinus aria-hidden className={iconStyles} />
              ) : isSelected ? (
                <IconCheck aria-hidden className={iconStyles} />
              ) : null}
            </div>
            {children}
          </>
        ))}
      </CheckboxButton>
      {props.description && <Description className='ms-6.5'>{props.description}</Description>}
      <FieldError className='ms-6.5'>{props.errorMessage}</FieldError>
    </CheckboxField>
  )
}
