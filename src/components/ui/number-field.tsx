'use client'
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react'
import {
  NumberField as AriaNumberField,
  type NumberFieldProps as AriaNumberFieldProps,
  Button,
  type ButtonProps,
  type ValidationResult,
} from 'react-aria-components/NumberField'

import { Description, FieldError, Group, Input, Label } from './field'
import { cx } from './utils'
export interface NumberFieldProps extends AriaNumberFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  placeholder?: string
}

export function NumberField({ label, description, errorMessage, placeholder, ...props }: NumberFieldProps) {
  return (
    <AriaNumberField {...props} className={cx(props.className, 'group flex flex-col gap-1')}>
      {label && <Label>{label}</Label>}
      <Group>
        <>
          <Input placeholder={placeholder} />
          <div className='flex h-full flex-col border-s'>
            <StepperButton slot='increment'>
              <IconChevronUp aria-hidden />
            </StepperButton>
            <div className='h-px w-full bg-border' />
            <StepperButton slot='decrement'>
              <IconChevronDown aria-hidden />
            </StepperButton>
          </div>
        </>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaNumberField>
  )
}

function StepperButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className='box-border w-6 flex-1 cursor-default border-0 bg-transparent py-0 pl-1 text-muted-foreground [-webkit-tap-highlight-color:transparent] group-disabled:opacity-50 hover:bg-muted forced-colors:group-disabled:text-[GrayText] pressed:bg-muted [&>svg]:size-3.5'
    />
  )
}
