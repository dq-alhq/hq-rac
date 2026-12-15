'use client'

import type { ReactNode } from 'react'

import { IconCalendar } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import {
  DateField as AriaDateField,
  type DateFieldProps as AriaDateFieldProps,
  DateInput as AriaDateInput,
  type DateInputProps,
  DateSegment,
  type DateValue,
  type ValidationResult,
} from 'react-aria-components/DateField'
import {
  DatePicker as AriaDatePicker,
  type DatePickerProps as AriaDatePickerProps,
} from 'react-aria-components/DatePicker'
import {
  DateRangePicker as AriaDateRangePicker,
  type DateRangePickerProps as AriaDateRangePickerProps,
} from 'react-aria-components/DateRangePicker'
import {
  TimeField as AriaTimeField,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
} from 'react-aria-components/TimeField'

import { Calendar, RangeCalendar } from './calendar'
import { Description, FieldButton, FieldError, FieldText, Group, Label } from './field'
import { PopoverContent } from './popover'

const segmentStyles = cva(
  'type-literal:p-0 type-literal:text-muted-foreground group-has-aria-[valuenow]:type-literal:text-foreground inline rounded-xs p-0.5 whitespace-nowrap caret-transparent forced-color-adjust-none [-webkit-tap-highlight-color:transparent] forced-colors:text-[ButtonText]',
  {
    variants: {
      isPlaceholder: {
        true: 'text-muted-foreground',
      },
      isDisabled: {
        true: 'cursor-default opacity-50 forced-colors:text-[GrayText]',
      },
      isFocused: {
        true: 'text-accent outline outline-accent forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]',
      },
      isHovered: {
        true: 'outline outline-accent/50 forced-colors:outline-[Highlight]',
      },
    },
  },
)

function DateInput(props: Omit<DateInputProps, 'children'>) {
  return (
    <AriaDateInput
      className={cn(
        'h-9 min-w-37.5 cursor-text scrollbar-none overflow-x-auto px-3 text-sm leading-8.5 whitespace-nowrap disabled:cursor-default',
        props.className,
      )}
      {...props}
    >
      {(segment) => <DateSegment segment={segment} className={segmentStyles} />}
    </AriaDateInput>
  )
}
export interface DateFieldProps<T extends DateValue> extends AriaDateFieldProps<T> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  prefix?: ReactNode
  suffix?: ReactNode
}

function DateField<T extends DateValue>({ label, description, errorMessage, ...props }: DateFieldProps<T>) {
  return (
    <AriaDateField
      {...props}
      className={cn(
        'flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
        props.className,
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix && <FieldText className='-mr-2'>{props.prefix}</FieldText>}
        <DateInput />
        {props.suffix && <FieldText className='-ml-2'>{props.suffix}</FieldText>}
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaDateField>
  )
}

export interface TimeFieldProps<T extends TimeValue> extends AriaTimeFieldProps<T> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  prefix?: ReactNode
  suffix?: ReactNode
}

function TimeField<T extends TimeValue>({ label, description, errorMessage, ...props }: TimeFieldProps<T>) {
  return (
    <AriaTimeField
      {...props}
      className={cn(
        'flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
        props.className,
      )}
    >
      {label && <Label>{label}</Label>}
      <Group>
        {props.prefix && <FieldText className='-mr-2'>{props.prefix}</FieldText>}
        <DateInput />
        {props.suffix && <FieldText className='-ml-2'>{props.suffix}</FieldText>}
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTimeField>
  )
}

export interface DatePickerProps<T extends DateValue> extends AriaDatePickerProps<T> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  prefix?: ReactNode
}

function DatePicker<T extends DateValue>({ label, description, errorMessage, ...props }: DatePickerProps<T>) {
  return (
    <AriaDatePicker
      {...props}
      className={cn(
        'group flex flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
        props.className,
      )}
    >
      {label && <Label>{label}</Label>}
      <Group className='w-auto min-w-52 cursor-text disabled:cursor-default'>
        {props.prefix && <FieldText className='-mr-2'>{props.prefix}</FieldText>}
        <DateInput className='min-w-37.5 flex-1 px-3 text-sm' />
        <FieldButton>
          <IconCalendar aria-hidden />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <PopoverContent className='p-2'>
        <Calendar />
      </PopoverContent>
    </AriaDatePicker>
  )
}

export interface DateRangePickerProps<T extends DateValue> extends AriaDateRangePickerProps<T> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  prefix?: ReactNode
}

function DateRangePicker<T extends DateValue>({ label, description, errorMessage, ...props }: DateRangePickerProps<T>) {
  return (
    <AriaDateRangePicker
      {...props}
      className={cn(
        'group flex max-w-full flex-col gap-1 not-data-invalid:has-hover:**:data-[slot=control]:border-ring data-invalid:*:data-[slot=label]:text-destructive',
        props.className,
      )}
    >
      {label && <Label>{label}</Label>}
      <Group className='w-auto min-w-52 cursor-text disabled:cursor-default'>
        {props.prefix && <FieldText className='-mr-2'>{props.prefix}</FieldText>}
        <div className='flex w-fit flex-1 scrollbar-none items-center overflow-x-auto overflow-y-clip'>
          <DateInput slot='start' className='ps-3 pe-2 text-sm' />
          <span
            aria-hidden='true'
            className='text-muted-foreground group-disabled:opacity-50 group-has-aria-[valuenow]:text-foreground forced-colors:text-[ButtonText] forced-colors:group-disabled:text-[GrayText]'
          >
            -
          </span>
          <DateInput slot='end' className='flex-1 ps-2 pe-3 text-sm' />
        </div>
        <FieldButton>
          <IconCalendar aria-hidden />
        </FieldButton>
      </Group>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <PopoverContent className='p-2'>
        <RangeCalendar />
      </PopoverContent>
    </AriaDateRangePicker>
  )
}

export { DateField, DatePicker, DateRangePicker, TimeField }
