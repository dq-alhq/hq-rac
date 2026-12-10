'use client'
import { IconSelector } from '@tabler/icons-react'
import React from 'react'
import {
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  Button,
  ListBox,
  type ListBoxItemProps,
  SelectValue,
  type ValidationResult,
} from 'react-aria-components/Select'
import { tv } from 'tailwind-variants'

import { Autocomplete } from './autocomplete'
import { Description, FieldError, Label } from './field'
import { DropdownItem, DropdownSection, type DropdownSectionProps } from './list-box'
import { PopoverContent } from './popover'
import { SearchField } from './search-field'
import { cx, focusRing } from './utils'

const selectStyles = tv({
  extend: focusRing,
  base: 'flex h-9 w-full cursor-default items-center gap-2 rounded-lg border border-input pr-2 pl-2.5 text-start font-sans transition [-webkit-tap-highlight-color:transparent] dark:bg-input/30',
  variants: {
    isDisabled: {
      false:
        'group-invalid:outline group-invalid:outline-destructive hover:border-ring dark:hover:bg-input/50 forced-colors:group-invalid:outline-[Mark] pressed:bg-input/30 dark:pressed:bg-input/50',
      true: 'opacity-50 forced-colors:text-[GrayText]',
    },
  },
})

export interface SelectProps<T, M extends 'single' | 'multiple'> extends Omit<AriaSelectProps<T, M>, 'children'> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  items?: Iterable<T>
  children: React.ReactNode | ((item: T) => React.ReactNode)
}

function Select<T, M extends 'single' | 'multiple' = 'single'>({
  label,
  description,
  errorMessage,
  children,
  items,
  ...props
}: SelectProps<T, M> & { isSearchable?: boolean }) {
  return (
    <AriaSelect
      {...props}
      className={cx(
        props.className,
        'group relative flex flex-col gap-1 font-sans not-invalid:has-hover:**:data-[slot=field-group]:border-ring invalid:*:data-[slot=label]:text-destructive',
      )}
    >
      {label && <Label>{label}</Label>}
      <Button data-slot='field-group' className={selectStyles}>
        <SelectValue className='flex-1 text-sm placeholder:text-muted-foreground placeholder-shown:text-muted-foreground'>
          {({ selectedText, defaultChildren }) => selectedText || defaultChildren}
        </SelectValue>
        <IconSelector
          aria-hidden
          className='size-4 text-muted-foreground group-disabled:opacity-50 forced-colors:text-[ButtonText] forced-colors:group-disabled:text-[GrayText]'
        />
      </Button>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <PopoverContent data-slot='popover' className='min-w-(--trigger-width)'>
        {props.isSearchable ? (
          <Autocomplete>
            <SearchField
              className='sticky top-0 z-10 border-b backdrop-blur-md supports-[-moz-appearance:none]:bg-popover'
              aria-label='Search'
              placeholder='Search...'
              autoFocus
            />
            <ListBox items={items} className='box-border p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)]'>
              {children}
            </ListBox>
          </Autocomplete>
        ) : (
          <ListBox items={items} className='box-border p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)]'>
            {children}
          </ListBox>
        )}
      </PopoverContent>
    </AriaSelect>
  )
}

function SelectItem(props: ListBoxItemProps) {
  return <DropdownItem {...props} />
}

function SelectSection<T>(props: DropdownSectionProps<T>) {
  return <DropdownSection {...props} />
}

Select.Item = SelectItem
Select.Section = SelectSection

export { Select, SelectItem, SelectSection }
