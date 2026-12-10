'use client'
import { IconEye, IconEyeClosed } from '@tabler/icons-react'
import { useState } from 'react'
import {
  TextField as AriaTextField,
  TextArea,
  type TextFieldProps as AriaTextFieldProps,
  type ValidationResult,
} from 'react-aria-components/TextField'
import { twMerge } from 'tailwind-variants'

import { Description, FieldButton, FieldError, FieldText, Group, Input, Label } from './field'
import { cx } from './utils'

export interface TextFieldProps<T extends HTMLInputElement | HTMLTextAreaElement> extends AriaTextFieldProps {
  label?: string
  description?: string
  placeholder?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  inputRef?: React.Ref<T>
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}

export function TextField({ label, description, errorMessage, ...props }: TextFieldProps<HTMLInputElement>) {
  return (
    <AriaTextField
      {...props}
      className={cx(
        props.className,
        'flex flex-col gap-1 not-invalid:has-hover:**:data-[slot=field-group]:border-ring invalid:*:data-[slot=label]:text-destructive',
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix && <FieldText className='-mr-2'>{props.prefix}</FieldText>}
        <Input ref={props.inputRef} />
        {props.suffix && <FieldText className='-ml-2'>{props.suffix}</FieldText>}
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  )
}

export function PasswordField({
  label,
  description,
  errorMessage,
  ...props
}: Omit<TextFieldProps<HTMLInputElement>, 'type' | 'suffix'>) {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <AriaTextField
      type='password'
      {...props}
      className={cx(
        props.className,
        'flex flex-col gap-1 not-invalid:has-hover:**:data-[slot=field-group]:border-ring invalid:*:data-[slot=label]:text-destructive',
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix && <FieldText className='-mr-2'>{props.prefix}</FieldText>}
        <Input ref={props.inputRef} type={showPassword ? 'text' : 'password'} />
        <FieldButton onPress={() => setShowPassword(!showPassword)}>
          <IconEye
            className={twMerge('size-5 transition-transform sm:size-4', showPassword ? 'scale-0' : 'scale-100')}
          />
          <IconEyeClosed
            className={twMerge(
              'absolute size-5 transition-transform sm:size-4',
              showPassword ? 'scale-100' : 'scale-0',
            )}
          />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  )
}

export function TextAreaField({ label, description, errorMessage, ...props }: TextFieldProps<HTMLTextAreaElement>) {
  return (
    <AriaTextField
      {...props}
      className={cx(
        props.className,
        'flex flex-col gap-1 not-invalid:has-hover:**:data-[slot=field-group]:border-ring invalid:*:data-[slot=label]:text-destructive',
      )}
    >
      {label && <Label>{label}</Label>}
      <Group className='grid h-full min-h-16 min-w-0'>
        {props.prefix && (
          <FieldText className='order-first w-full justify-start pt-2 [.border-b]:pb-2'>{props.prefix}</FieldText>
        )}
        <TextArea
          ref={props.inputRef}
          className='field-sizing-content min-h-16 min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-foreground outline-hidden [-webkit-tap-highlight-color:transparent] placeholder:text-muted-foreground disabled:opacity-50'
        />
        {props.suffix && (
          <FieldText className='order-last w-full justify-between pt-2 [.border-b]:pb-2'>{props.suffix}</FieldText>
        )}
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  )
}
