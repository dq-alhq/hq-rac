'use client'

import { IconLoader2, IconSearch, IconX } from '@tabler/icons-react'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components'
import {
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
  type ValidationResult,
} from 'react-aria-components/SearchField'

import { Description, FieldError, FieldText, Group, Input, Label } from './field'
import { FieldButton } from './field'

export interface SearchFieldProps extends AriaSearchFieldProps {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  placeholder?: string
  isPending?: boolean
}

export function SearchField({ label, description, errorMessage, placeholder, isPending, ...props }: SearchFieldProps) {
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
        <FieldText className='-mr-2'>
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
        <FieldButton className='group-empty:invisible'>
          <IconX aria-hidden className='size-4' />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaSearchField>
  )
}
