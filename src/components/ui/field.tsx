'use client'
import type { ComponentProps } from 'react'

import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components/Button'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { type FieldErrorProps, FieldError as AriaFieldError } from 'react-aria-components/FieldError'
import { type FormProps, Form as AriaForm } from 'react-aria-components/Form'
import { Group as AriaGroup, type GroupProps } from 'react-aria-components/Group'
import { type InputProps, Input as AriaInput } from 'react-aria-components/Input'
import { type LabelProps, Label as AriaLabel } from 'react-aria-components/Label'
import { Text, type TextProps } from 'react-aria-components/Text'
import { twMerge } from 'tailwind-variants'
import { tv } from 'tailwind-variants'

import { cx, focusRing } from './utils'

function Label(props: LabelProps) {
  return (
    <AriaLabel
      {...props}
      data-slot='label'
      className={twMerge('w-fit cursor-default text-sm font-medium text-foreground', props.className)}
    />
  )
}

function Title(props: TextProps) {
  return (
    <Text
      {...props}
      slot='label'
      className={twMerge(
        'text-sm font-medium group-has-[>svg]:col-start-2 in-invalid:text-destructive',
        props.className,
      )}
    />
  )
}

function Description(props: TextProps) {
  return (
    <Text
      {...props}
      slot='description'
      className={twMerge(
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
      className={cx(
        props.className,
        'text-xs font-medium text-destructive contain-inline-size forced-colors:text-[Mark]',
      )}
    />
  )
}

const fieldStyles = tv({
  base: 'transition',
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

const groupStyles = tv({
  extend: focusRing,
  base: 'group box-border flex h-9 items-center overflow-hidden rounded-lg border border-input bg-transparent transition hover:border-ring dark:bg-input/30 forced-colors:bg-[Field]',
  variants: fieldStyles.variants,
})

function Group(props: GroupProps) {
  return (
    <AriaGroup
      data-slot='field-group'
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
      className={cx(
        props.className,
        'min-h-9 min-w-0 flex-1 border-none px-2.5 py-0 text-sm text-foreground outline-hidden [-webkit-tap-highlight-color:transparent] placeholder:text-muted-foreground disabled:opacity-50',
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
      className={cx(
        props.className,
        "relative mx-1.5 inline-flex cursor-default items-center justify-center gap-1.5 rounded-md border-none bg-transparent p-1 text-center text-sm text-muted-foreground transition [-webkit-tap-highlight-color:transparent] hover:bg-muted disabled:opacity-50 pressed:bg-muted [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
      className={twMerge(
        "relative mx-1.5 inline-flex cursor-default items-center justify-center gap-1.5 rounded-md border-none bg-transparent p-1 text-center text-sm text-muted-foreground group-disabled:opacity-50 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        props.className,
      )}
    />
  )
}

function Form(props: FormProps) {
  return <AriaForm style={{ ...props.style, gap: 'inherit', display: 'flex', flexDirection: 'column' }} {...props} />
}

const FieldSet = ({ className, ...props }: ComponentProps<'fieldset'>) => (
  <fieldset
    className={twMerge(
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
    className={twMerge('mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base', className)}
    data-slot='field-legend'
    data-variant={variant}
    {...props}
  />
)

const FieldGroup = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={twMerge('group/field-group @container/field-group flex w-full flex-col gap-4', className)}
    data-slot='field-group'
    {...props}
  />
)

export {
  Group,
  FieldGroup,
  FieldButton,
  FieldText,
  Form,
  Label,
  Title,
  Description,
  FieldError,
  Input,
  FieldSet,
  Legend,
  fieldStyles,
  groupStyles,
}
