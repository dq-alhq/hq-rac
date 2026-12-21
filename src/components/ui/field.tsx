'use client'

import type { ReactNode, ComponentProps } from 'react'

import {
  IconChevronDown,
  IconChevronUp,
  IconLoader2,
  IconSearch,
  IconX,
  IconEye,
  IconEyeClosed,
} from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useState } from 'react'
import { type ButtonProps as AriaButtonProps, Button as AriaButton } from 'react-aria-components/Button'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  type FieldErrorProps,
  FieldError as AriaFieldError,
  type ValidationResult,
} from 'react-aria-components/FieldError'
import { type FormProps, Form as AriaForm } from 'react-aria-components/Form'
import { type GroupProps, Group as AriaGroup } from 'react-aria-components/Group'
import { type InputProps, Input as AriaInput } from 'react-aria-components/Input'
import { type LabelProps, Label as AriaLabel } from 'react-aria-components/Label'
import {
  NumberField as AriaNumberField,
  type NumberFieldProps as AriaNumberFieldProps,
  Button,
} from 'react-aria-components/NumberField'
import {
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
} from 'react-aria-components/SearchField'
import { type TextProps, Text } from 'react-aria-components/Text'
import {
  TextField as AriaTextField,
  TextArea,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components/TextField'

function Label(props: LabelProps) {
  return (
    <AriaLabel
      {...props}
      data-slot='label'
      className={cn(
        'w-fit cursor-default text-sm font-medium text-foreground group-data-[slot=field]:group-data-invalid:text-destructive',
        props.className,
      )}
    />
  )
}

function Title(props: TextProps) {
  return (
    <Text
      {...props}
      slot='label'
      className={cn('text-sm font-medium group-has-[>svg]:col-start-2 in-invalid:text-destructive', props.className)}
    />
  )
}

function Description(props: TextProps) {
  return (
    <Text
      {...props}
      slot='description'
      className={cn(
        'text-xs text-muted-foreground contain-inline-size group-disabled:opacity-50 in-data-invalid:text-destructive/80 group-disabled:forced-colors:text-[GrayText]',
        props.className,
      )}
    />
  )
}

function FieldError(props: FieldErrorProps) {
  return (
    <AriaFieldError
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('text-xs font-medium text-destructive contain-inline-size forced-colors:text-[Mark]', className),
      )}
    />
  )
}

const groupStyles = cva(
  'group box-border flex h-8 items-center overflow-hidden rounded-lg border border-input bg-transparent transition hover:border-ring dark:bg-input/30 forced-colors:bg-[Field]',
  {
    variants: {
      isFocusWithin: {
        false: 'forced-colors:border-[ButtonBorder]',
        true: 'border-ring ring-3 ring-ring/50 forced-colors:border-[Highlight]',
      },
      isInvalid: {
        true: 'border-destructive! ring-destructive/20! forced-colors:border-[Mark]',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:border-[GrayText]',
      },
    },
  },
)

function Group(props: GroupProps) {
  return (
    <AriaGroup
      data-slot='control'
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        groupStyles({ ...renderProps, className }),
      )}
    />
  )
}

function Input(props: InputProps & { ref?: React.Ref<HTMLInputElement> }) {
  return (
    <AriaInput
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'min-h-8 min-w-0 flex-1 border-none px-2.5 py-0 text-sm text-foreground outline-hidden [-webkit-tap-highlight-color:transparent] placeholder:text-muted-foreground disabled:opacity-50',
          className,
        ),
      )}
    />
  )
}

function FieldButton(props: AriaButtonProps) {
  return (
    <AriaButton
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          "relative mx-1.5 inline-flex cursor-default items-center justify-center gap-1.5 rounded-md border-none bg-transparent p-1 text-center text-sm text-muted-foreground transition [-webkit-tap-highlight-color:transparent] hover:bg-muted disabled:opacity-50 data-pressed:bg-muted [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className,
        ),
      )}
    />
  )
}

function FieldText(props: ComponentProps<'span'>) {
  return (
    <span
      role='presentation'
      {...props}
      onClick={(e) => {
        e.currentTarget.parentElement?.querySelector('input')?.focus()
      }}
      tabIndex={-1}
      onKeyDown={(e) => {
        e.preventDefault()
      }}
      className={cn(
        "relative mx-1.5 inline-flex cursor-default items-center justify-center gap-1.5 rounded-md border-none bg-transparent p-1 text-center text-sm text-muted-foreground group-disabled:opacity-50 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        props.className,
      )}
    />
  )
}

function Form({ className, ...props }: FormProps) {
  return <AriaForm className={cn('flex h-[inherit] flex-col gap-4', className)} {...props} />
}

const FieldSet = ({ className, ...props }: ComponentProps<'fieldset'>) => (
  <fieldset
    className={cn(
      'flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
      className,
    )}
    data-slot='field-set'
    {...props}
  />
)

const Legend = ({
  className,
  variant = 'legend',
  ...props
}: ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) => (
  <legend
    className={cn('mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base', className)}
    data-slot='field-legend'
    data-variant={variant}
    {...props}
  />
)

const FieldGroup = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={cn('group/field-group @container/field-group flex w-full flex-col gap-4', className)}
    data-slot='field-group'
    {...props}
  />
)

function isValid(type: 'name' | 'email' | 'number' | 'password', value: string) {
  switch (type) {
    case 'name':
      return value.trim() !== ''
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    case 'number':
      return !isNaN(Number(value))
    case 'password':
      return value.length >= 8
    default:
      return false
  }
}

interface NumberFieldProps extends AriaNumberFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  placeholder?: string
  prefix?: ReactNode
}
function NumberField({ label, description, errorMessage, placeholder, ...props }: NumberFieldProps) {
  return (
    <AriaNumberField
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'group flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
          className,
        ),
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        <>
          {props.prefix && <FieldText className='-me-1'>{props.prefix}</FieldText>}
          <Input placeholder={placeholder} />
          <div className='flex h-full flex-col border-s'>
            <Button
              className='box-border w-6 flex-1 cursor-default border-0 bg-transparent py-0 ps-1 text-muted-foreground [-webkit-tap-highlight-color:transparent] group-disabled:opacity-50 hover:bg-muted data-pressed:bg-muted forced-colors:group-disabled:text-[GrayText]'
              slot='increment'
            >
              <IconChevronUp aria-hidden size={14} />
            </Button>
            <div className='h-px w-full bg-border' />
            <Button
              className='box-border w-6 flex-1 cursor-default border-0 bg-transparent py-0 ps-1 text-muted-foreground [-webkit-tap-highlight-color:transparent] group-disabled:opacity-50 hover:bg-muted data-pressed:bg-muted forced-colors:group-disabled:text-[GrayText]'
              slot='decrement'
            >
              <IconChevronDown aria-hidden size={14} />
            </Button>
          </div>
        </>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaNumberField>
  )
}

interface TextFieldProps<T extends HTMLInputElement | HTMLTextAreaElement> extends AriaTextFieldProps {
  label?: string
  description?: string
  placeholder?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  inputRef?: React.Ref<T>
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}

function TextField({ label, description, errorMessage, ...props }: TextFieldProps<HTMLInputElement>) {
  return (
    <AriaTextField
      {...props}
      data-slot='field'
      className={composeRenderProps(props.className, (className) =>
        cn('group flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring', className),
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix && <FieldText className='-me-1'>{props.prefix}</FieldText>}
        <Input ref={props.inputRef} />
        {props.suffix && <FieldText className='-ms-1'>{props.suffix}</FieldText>}
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  )
}

function PasswordField({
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
      data-slot='field'
      className={composeRenderProps(props.className, (className) =>
        cn('flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring', className),
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix && <FieldText className='-me-1'>{props.prefix}</FieldText>}
        <Input ref={props.inputRef} type={showPassword ? 'text' : 'password'} />
        <FieldButton onPress={() => setShowPassword(!showPassword)}>
          <IconEye className={cn('size-5 transition-transform sm:size-4', showPassword ? 'scale-0' : 'scale-100')} />
          <IconEyeClosed
            className={cn('absolute size-5 transition-transform sm:size-4', showPassword ? 'scale-100' : 'scale-0')}
          />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  )
}

function TextareaField({ label, description, errorMessage, ...props }: TextFieldProps<HTMLTextAreaElement>) {
  return (
    <AriaTextField
      {...props}
      data-slot='field'
      className={composeRenderProps(props.className, (className) =>
        cn('flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring', className),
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

interface SearchFieldProps extends AriaSearchFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  placeholder?: string
  isPending?: boolean
}

function SearchField({ label, description, errorMessage, placeholder, isPending, ...props }: SearchFieldProps) {
  return (
    <AriaSearchField
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'group flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
          className,
        ),
      )}
    >
      {label && <Label>{label}</Label>}
      <Group className='in-data-[slot=popover]:rounded-b-none in-data-[slot=popover]:border-none in-data-[slot=popover]:ring-transparent in-data-[slot=popover]:outline-hidden'>
        <FieldText className='-me-1'>
          {isPending ? (
            <IconLoader2 aria-hidden className='animate-spin' />
          ) : (
            <IconSearch
              onClick={(e) => {
                e.currentTarget.parentElement?.querySelector('input')?.focus()
              }}
              aria-hidden
            />
          )}
        </FieldText>
        <Input placeholder={placeholder} className='ps-2 [&::-webkit-search-cancel-button]:hidden' />
        <FieldButton className='group-data-empty:invisible'>
          <IconX aria-hidden className='size-4' />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaSearchField>
  )
}

export {
  SearchField,
  TextField,
  PasswordField,
  TextareaField,
  Description,
  FieldButton,
  FieldError,
  FieldGroup,
  FieldSet,
  FieldText,
  Form,
  Group,
  Input,
  Label,
  Legend,
  Title,
  isValid,
  NumberField,
}
