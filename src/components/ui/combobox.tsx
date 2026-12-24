'use client'

import type { ReactNode } from 'react';

import { IconChevronDown } from '@tabler/icons-react';
import { cn } from 'cn';
import {
    ComboBox as AriaComboBox,
    type ComboBoxProps as AriaComboBoxProps,
    ComboBoxValue,
    type Key,
    ListBox,
    type ListBoxItemProps,
    type ValidationResult,
} from 'react-aria-components/ComboBox';

import { Description, FieldButton, FieldError, Group, Input, Label } from './field';
import { DropdownItem, DropdownSection, type DropdownSectionProps } from './list-box';
import { PopoverContent } from './popover';
import { Tag, TagGroup } from './tag-group';

export interface ComboBoxProps<T, M extends 'single' | 'multiple'> extends Omit<AriaComboBoxProps<T, M>, 'children'> {
  label?: string
  description?: string | null
  errorMessage?: string | ((validation: ValidationResult) => string)
  placeholder?: string
  children: ReactNode | ((item: T) => ReactNode)
}

function Combobox<T, M extends 'single' | 'multiple' = 'single'>({
  label,
  description,
  errorMessage,
  children,
  items,
  ...props
}: ComboBoxProps<T, M>) {
  return (
    <AriaComboBox
      {...props}
      data-slot='field'
      menuTrigger={props.menuTrigger ?? 'focus'}
      className={cn('group flex flex-col gap-1', props.className)}
    >
      {label && <Label>{label}</Label>}
      <Group className={cn('group-data-open:ring-3 group-data-open:border-ring group-data-open:ring-ring/50',props.selectionMode === 'multiple' ? 'h-auto min-h-8 items-center py-0.75' : '')}>
        {props.selectionMode === 'multiple' ? (
          <>
            <ComboBoxValue<T> className='flex w-full flex-wrap items-center'>
              {({ state }) => (
                <>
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
                  <Input
                    className='-my-1'
                    onKeyDown={(e) => {
                      if (
                        e.key === 'Backspace' &&
                        e.currentTarget.value === '' &&
                        Array.isArray(state?.value) &&
                        state.value.length > 0
                      ) {
                        e.preventDefault()
                        state.setValue(state.value.slice(0, -1))
                      }
                    }}
                  />
                </>
              )}
            </ComboBoxValue>
          </>
        ) : (
          <Input className='ps-2.5 pe-1' />
        )}
        <FieldButton>
          <IconChevronDown aria-hidden />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <PopoverContent className='w-(--trigger-width)'>
        <ListBox items={items} className='box-border p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)]'>
          {children}
        </ListBox>
      </PopoverContent>
    </AriaComboBox>
  )
}

function ComboboxItem(props: ListBoxItemProps) {
  return <DropdownItem {...props} />
}

function ComboboxSection<T>(props: DropdownSectionProps<T>) {
  return <DropdownSection {...props} />
}

Combobox.Item = ComboboxItem
Combobox.Section = ComboboxSection

export { Combobox, ComboboxItem, ComboboxSection };
export type { Key };
