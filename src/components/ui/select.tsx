'use client'

import type { ReactNode } from 'react';

import { IconCirclePlus, IconSelector } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';
import { cn } from 'cn';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import {
    Select as AriaSelect,
    type SelectProps as AriaSelectProps,
    Button,
    type Key,
    ListBox,
    type ListBoxItemProps,
    SelectValue,
    type ValidationResult,
} from 'react-aria-components/Select';

import { Autocomplete } from './autocomplete';
import { Description, FieldButton, FieldError, Group, Label, SearchField } from './field';
import { DropdownItem, DropdownSection, type DropdownSectionProps } from './list-box';
import { PopoverContent } from './popover';
import { Tag, TagGroup } from './tag-group';

const selectStyles = cva(
  'flex h-8 w-full cursor-default items-center gap-2 rounded-lg border border-input ps-2.5 pe-2 text-start outline-hidden transition [-webkit-tap-highlight-color:transparent] data-focus-visible:border-ring data-focus-visible:ring-3 data-focus-visible:ring-ring/50 data-[multiple=true]:h-auto data-[multiple=true]:min-h-8 dark:bg-input/30',
  {
    variants: {
      isDisabled: {
        false:
          'group-data-invalid:outline group-data-invalid:outline-destructive hover:border-ring data-pressed:border-ring data-pressed:ring-3 data-pressed:ring-ring/50 dark:hover:bg-input/50 forced-colors:group-data-invalid:outline-[Mark]',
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
          'group relative flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring',
          className,
        ),
      )}
    >
      {label && <Label>{label}</Label>}
      {props.selectionMode === 'multiple' ? (
        <Group className='h-auto min-h-8 items-center py-0.75'>
          <SelectValue
            data-slot='value'
            className='flex-1 text-sm whitespace-nowrap data-placeholder:text-muted-foreground'
          >
            {({ state }) => (
              <TagGroup
                aria-label='Items'
                className={state?.selectedItems.length > 0 ? 'inline-flex ps-1' : 'hidden'}
                items={state.selectedItems.filter((item) => item.key != null)}
                onRemove={(keys) => {
                  if (Array.isArray(state.value)) {
                    state.setValue(state.value.filter((k) => !keys.has(k)))
                  }
                }}
              >
                {(item) => (
                  <Tag id={item.key} textValue={item.textValue}>
                    {item.textValue}
                  </Tag>
                )}
              </TagGroup>
            )}
          </SelectValue>
          <FieldButton>
            <IconCirclePlus
              aria-hidden
              data-slot='indicator'
              className='size-4 text-muted-foreground group-disabled:opacity-50 forced-colors:text-[ButtonText] forced-colors:group-disabled:text-[GrayText]'
            />
          </FieldButton>
        </Group>
      ) : (
        <Button data-slot='control' data-multiple={props.selectionMode === 'multiple'} className={selectStyles}>
          <SelectValue
            data-slot='value'
            className='flex-1 text-sm whitespace-nowrap data-placeholder:text-muted-foreground'
          />
          <IconSelector
            aria-hidden
            data-slot='indicator'
            className='size-4 text-muted-foreground group-disabled:opacity-50 forced-colors:text-[ButtonText] forced-colors:group-disabled:text-[GrayText]'
          />
        </Button>
      )}
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <PopoverContent data-slot='popover' placement='bottom end' className={props.selectionMode === 'multiple' ? 'min-w-62.5' : 'min-w-(--trigger-width)'}>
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

export { Select, SelectItem, SelectSection };
export type { Key };
