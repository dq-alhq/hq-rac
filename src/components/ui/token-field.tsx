'use client'
import React from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  TokenField as AriaTokenField,
  TokenInput as AriaTokenInput,
  Token as AriaToken,
  type TokenFieldProps as AriaTokenFieldProps,
  type TokenInputProps,
  type TokenProps,
  type TokenFieldValue,
} from 'react-aria-components/TokenField'
import { tv } from 'tailwind-variants'

import { Description, Label, fieldStyles } from './field'
import { cx, focusRing } from './utils'

const tokenFieldStyles = tv({
  base: 'flex w-full flex-col gap-1 font-sans',
})

const tokenInputStyles = tv({
  extend: focusRing,
  base: 'group box-border w-full rounded-lg border bg-white px-3 py-2 font-sans text-sm text-neutral-800 outline-0 transition [-webkit-tap-highlight-color:transparent] disabled:text-neutral-200 disabled:select-none aria-multiline:min-h-25 dark:bg-neutral-900 dark:text-neutral-200 dark:disabled:text-neutral-600 forced-colors:bg-[Field]',
  variants: {
    isFocused: fieldStyles.variants.isFocusWithin,
    isDisabled: fieldStyles.variants.isDisabled,
  },
})

const tokenStyles = tv({
  extend: focusRing,
  base: 'mx-0.5 inline-flex h-5 cursor-default items-center rounded-full bg-blue-100 px-2 py-px whitespace-nowrap text-blue-700 transition [-webkit-tap-highlight-color:transparent] group-data-disabled:bg-neutral-100 group-data-disabled:text-neutral-300 selection:bg-transparent dark:bg-blue-400/20 dark:text-blue-300 dark:group-data-disabled:bg-neutral-800 dark:group-data-disabled:text-neutral-600 forced-colors:group-data-disabled:text-[GrayText]',
  variants: {
    isSelected: {
      true: 'bg-blue-600 text-white forced-color-adjust-none dark:bg-blue-600 dark:text-white forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]',
    },
  },
})

export interface TokenFieldProps<T extends TokenFieldValue = TokenFieldValue> extends Omit<
  AriaTokenFieldProps<T>,
  'children'
> {
  label?: string
  description?: string
  inputRef?: React.Ref<HTMLDivElement>
  children: TokenInputProps['children']
}

export function TokenField<T extends TokenFieldValue = TokenFieldValue>({
  label,
  description,
  className,
  inputRef,
  children,
  ...props
}: TokenFieldProps<T>) {
  return (
    <AriaTokenField {...props} className={cx(className, tokenFieldStyles())}>
      {label && <Label>{label}</Label>}
      <AriaTokenInput ref={inputRef} className={tokenInputStyles}>
        {children}
      </AriaTokenInput>
      {description && <Description>{description}</Description>}
    </AriaTokenField>
  )
}

export function Token(props: TokenProps) {
  return (
    <AriaToken
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        tokenStyles({ ...renderProps, className }),
      )}
    />
  )
}
