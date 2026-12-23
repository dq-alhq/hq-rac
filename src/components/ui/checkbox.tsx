'use client'

import { IconCheck, IconMinus } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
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

import { Description, FieldError, Label } from './field'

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
      {...props}
      data-orientation={props.orientation ?? 'vertical'}
      className={composeRenderProps(props.className, (className) =>
        cn('group flex flex-col gap-1 data-invalid:*:data-[slot=label]:text-destructive', className),
      )}
    >
      {props.label && <Label>{props.label}</Label>}
      <div className='flex gap-2 group-data-[orientation=horizontal]:gap-4 group-data-[orientation=vertical]:flex-col'>
        {props.children}
      </div>
      {props.description && <Description>{props.description}</Description>}
      <FieldError>{props.errorMessage}</FieldError>
    </AriaCheckboxGroup>
  )
}

const checkboxStyles = cva(
  'group/checkbox relative flex items-center gap-2 rounded text-sm [-webkit-tap-highlight-color:transparent] data-focus-visible:ring-2 data-focus-visible:ring-ring/50 data-focus-visible:ring-offset-2',
  {
    variants: {
      isDisabled: {
        false:
          'text-foreground data-invalid:text-destructive forced-colors:text-[ButtonText] forced-colors:data-invalid:text-[Mark]',
        true: 'pointer-events-none opacity-50',
      },
    },
  },
)
const boxStyles = cva(
  'box-border flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--radius)-5px)] border transition',
  {
    variants: {
      isSelected: {
        false:
          'border-input bg-transparent group-hover/checkbox:border-ring group-hover/checkbox:bg-primary/10 dark:border-input dark:bg-input/30 dark:group-hover/checkbox:bg-primary/30',
        true: 'border-primary bg-primary forced-colors:[--color:Highlight]!',
      },
      isInvalid: {
        true: 'border-destructive! bg-destructive/10! dark:border-destructive! dark:bg-destructive/20! forced-colors:[--color:Mark]! **:[svg]:text-destructive!',
      },
      isDisabled: {
        true: 'forced-colors:[--color:GrayText]!',
      },
    },
  },
)

const iconStyles = 'size-3.5 text-primary-foreground pointer-events-none'

interface CheckboxProps extends CheckboxFieldProps {
  children?: ReactNode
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
