'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { type ReactNode } from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  RadioField,
  RadioButton,
  RadioGroup as RACRadioGroup,
  type RadioGroupProps as RACRadioGroupProps,
  type RadioFieldProps,
  type ValidationResult,
} from 'react-aria-components/RadioGroup'

import { Description, FieldError, Label } from './field'

export interface RadioGroupProps extends Omit<RACRadioGroupProps, 'children'> {
  label?: string
  children?: ReactNode
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
}

export function RadioGroup(props: RadioGroupProps) {
  return (
    <RACRadioGroup
      {...props}
      className={composeRenderProps(props.className, (className) => cn('group flex flex-col gap-1', className))}
    >
      <Label>{props.label}</Label>
      <div className='flex gap-2 group-data-[orientation=horizontal]:gap-4 group-data-[orientation=vertical]:flex-col'>
        {props.children}
      </div>
      {props.description && <Description>{props.description}</Description>}
      <FieldError>{props.errorMessage}</FieldError>
    </RACRadioGroup>
  )
}

const radioStyles = cva(
  'group/radio relative flex items-center gap-2 text-sm [-webkit-tap-highlight-color:transparent]',
  {
    variants: {
      isDisabled: {
        false:
          'text-foreground invalid:text-destructive forced-colors:text-[ButtonText] forced-colors:invalid:text-[Mark]',
        true: 'pointer-events-none opacity-50',
      },
    },
  },
)

const radioBoxStyles = cva(
  'box-border size-4 shrink-0 rounded-full border transition focus-visible:ring-2 focus-visible:ring-ring/50',
  {
    variants: {
      isSelected: {
        false:
          'border-input group-hover/radio:border-ring group-hover/radio:bg-accent/10 dark:border-input dark:bg-input/30 dark:group-hover/radio:bg-accent/30',
        true: 'border-5 border-accent bg-accent-foreground forced-colors:[--color:Highlight]!',
      },
      isInvalid: {
        true: 'border-destructive! bg-destructive dark:border-destructive! forced-colors:[--color:Mark]!',
      },
      isDisabled: {
        true: 'forced-colors:[--color:GrayText]!',
      },
    },
  },
)

export interface RadioProps extends RadioFieldProps {
  description?: string
}

export function Radio(props: RadioProps) {
  return (
    <RadioField {...props} className='group flex flex-col gap-1'>
      <RadioButton
        className={composeRenderProps(props.className, (className, renderProps) =>
          radioStyles({ ...renderProps, className }),
        )}
      >
        {composeRenderProps(props.children, (children, renderProps) => (
          <>
            <div className={radioBoxStyles(renderProps)} />
            {children}
          </>
        ))}
      </RadioButton>
      {props.description && <Description className='ms-6.5'>{props.description}</Description>}
    </RadioField>
  )
}
