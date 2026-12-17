'use client'

import type { ReactNode } from 'react'

import { IconSelector } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Select as AriaSelect,
  type Key,
  type SelectProps as AriaSelectProps,
  Button,
  ListBox,
  type ListBoxItemProps,
  SelectValue,
  type ValidationResult,
} from 'react-aria-components/Select'

import { Autocomplete } from './autocomplete'
import { Description, FieldError, Label } from './field'
import { DropdownItem, DropdownSection, type DropdownSectionProps } from './list-box'
import { PopoverContent } from './popover'
import { SearchField } from './search-field'

const selectStyles = cva(
  'flex h-8 w-full cursor-default items-center gap-2 rounded-lg border border-input ps-2.5 pe-2 text-start transition [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50 dark:bg-input/30',
  {
    variants: {
      isDisabled: {
        false:
          'group-data-invalid:outline group-data-invalid:outline-destructive hover:border-ring data-pressed:bg-input/30 dark:hover:bg-input/50 dark:data-pressed:bg-input/50 forced-colors:group-data-invalid:outline-[Mark]',
        true: 'opacity-50 forced-colors:text-[GrayText]',
      },
    },
  },
)

export interface SelectProps<T, M extends 'single' | 'multiple'> extends Omit<AriaSelectProps<T, M>, 'children'> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  items?: Iterable<T>
  children: ReactNode | ((item: T) => ReactNode)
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
      data-slot='field'
      className={composeRenderProps(props.className, (className) =>
        cn(
          'group relative flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring invalid:*:data-[slot=label]:text-destructive',
          className,
        ),
      )}
    >
      {label && <Label>{label}</Label>}
      <Button data-slot='control' className={selectStyles}>
        <SelectValue
          data-slot='value'
          className='flex-1 text-sm placeholder:text-muted-foreground placeholder-shown:text-muted-foreground'
        >
          {({ selectedText, defaultChildren }) => selectedText || defaultChildren}
        </SelectValue>
        <IconSelector
          aria-hidden
          data-slot='indicator'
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
export type { Key }
