'use client'

import type { ComponentProps } from 'react'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { type ButtonProps as AriaButtonProps, Button as AriaButton } from 'react-aria-components/Button'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { type FieldErrorProps, FieldError as AriaFieldError } from 'react-aria-components/FieldError'
import { type FormProps, Form as AriaForm } from 'react-aria-components/Form'
import { type GroupProps, Group as AriaGroup } from 'react-aria-components/Group'
import { type InputProps, Input as AriaInput } from 'react-aria-components/Input'
import { type LabelProps, Label as AriaLabel } from 'react-aria-components/Label'
import { type TextProps, Text } from 'react-aria-components/Text'

function Label(props: LabelProps) {
  return (
    <AriaLabel
      {...props}
      data-slot='label'
      className={cn('w-fit cursor-default text-sm font-medium text-foreground', props.className)}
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

const fieldStyles = cva('transition', {
  variants: {
    isFocusWithin: {
      false: 'forced-colors:border-[ButtonBorder]',
      true: 'border-ring ring-3 ring-ring/50 forced-colors:border-[Highlight]',
    },
    isInvalid: {
      true: 'border-destructive ring-destructive/20 forced-colors:border-[Mark]',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:border-[GrayText]',
    },
  },
})

const groupStyles = cva(
  'group box-border flex h-8 items-center overflow-hidden rounded-lg border border-input bg-transparent transition hover:border-ring dark:bg-input/30 forced-colors:bg-[Field]',
  {
    variants: {
      isFocusWithin: {
        false: 'forced-colors:border-[ButtonBorder]',
        true: 'border-ring ring-3 ring-ring/50 forced-colors:border-[Highlight]',
      },
      isInvalid: {
        true: 'border-destructive ring-destructive/20 forced-colors:border-[Mark]',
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

export interface ButtonProps extends AriaButtonProps {
  /** @default 'primary' */
  variant?: 'primary' | 'secondary' | 'destructive' | 'icon'
}

function FieldButton(props: ButtonProps) {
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

export {
  Description,
  FieldButton,
  FieldError,
  FieldGroup,
  FieldSet,
  fieldStyles,
  FieldText,
  Form,
  Group,
  groupStyles,
  Input,
  Label,
  Legend,
  Title,
  isValid,
}
