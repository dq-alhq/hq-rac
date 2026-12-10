'use client'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import {
    Calendar as AriaCalendar,
    CalendarGridHeader as AriaCalendarGridHeader,
    CalendarCell,
    CalendarGrid,
    CalendarGridBody,
    CalendarHeaderCell,
    CalendarHeading,
    CalendarMonthPicker,
    CalendarYearPicker,
    Text,
    type CalendarProps as AriaCalendarProps,
    type DateValue,
} from 'react-aria-components/Calendar';
import { useLocale } from 'react-aria-components/I18nProvider';
import {
    RangeCalendar as AriaRangeCalendar,
    type RangeCalendarProps as AriaRangeCalendarProps,
} from 'react-aria-components/RangeCalendar';
import { tv } from 'tailwind-variants';

import { Button } from './button';
import { Select, SelectItem } from './select';
import { cx, focusRing } from './utils';

const cellStyles = tv({
  extend: focusRing,
  base: 'flex aspect-square w-[calc(100cqw/7)] cursor-default items-center justify-center rounded-md text-sm forced-color-adjust-none [-webkit-tap-highlight-color:transparent]',
  variants: {
    isSelected: {
      false: 'text-foreground hover:bg-muted pressed:bg-accent pressed:text-accent-foreground',
      true: 'bg-accent text-accent-foreground invalid:bg-destructive/10 invalid:text-destructive dark:invalid:bg-destructive/20 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:invalid:bg-[Mark]',
    },
    isDisabled: {
      true: 'opacity-50',
    },
  },
})

export interface CalendarProps<T extends DateValue> extends AriaCalendarProps<T> {
  errorMessage?: string
}

function Calendar<T extends DateValue>({ errorMessage, ...props }: CalendarProps<T>) {
  let { direction } = useLocale()
  let months = props.visibleDuration?.months || 1
  return (
    <AriaCalendar {...props} className={cx(props.className, 'flex w-full max-w-fit gap-3 overflow-auto p-1 font-sans')}>
      {Array.from({ length: months }, (_, i) => (
        <div key={i} className='@container flex w-[calc(9*var(--spacing)*7)] flex-col'>
          <header className='mb-4 flex h-8 items-center gap-1'>
            {i === 0 && (
              <Button variant='ghost' slot='previous'>
                {direction === 'rtl' ? <IconChevronRight aria-hidden /> : <IconChevronLeft aria-hidden />}
              </Button>
            )}
            {months > 1 ? (
              <CalendarHeading
                offset={{ months: i }}
                className='flex-1 text-center font-sans text-base font-semibold text-foreground [font-variation-settings:normal]'
              />
            ) : (
              <div className='grid w-full grid-cols-2 gap-1'>
                <CalendarMonthPicker>
                  {(props) => <Select {...props}>{(item) => <SelectItem>{item.formatted}</SelectItem>}</Select>}
                </CalendarMonthPicker>
                <CalendarYearPicker>
                  {(props) => <Select {...props}>{(item) => <SelectItem>{item.formatted}</SelectItem>}</Select>}
                </CalendarYearPicker>
              </div>
            )}
            {i === months - 1 && (
              <Button variant='ghost' slot='next'>
                {direction === 'rtl' ? <IconChevronLeft aria-hidden /> : <IconChevronRight aria-hidden />}
              </Button>
            )}
          </header>
          <CalendarGrid offset={{ months: i }} className='border-spacing-0 [&_td]:px-0 [&_td]:py-px'>
            <CalendarGridHeader />
            <CalendarGridBody>{(date) => <CalendarCell date={date} className={cellStyles} />}</CalendarGridBody>
          </CalendarGrid>
        </div>
      ))}
      {errorMessage && (
        <Text slot='errorMessage' className='text-sm text-red-600'>
          {errorMessage}
        </Text>
      )}
    </AriaCalendar>
  )
}

export function CalendarGridHeader() {
  return (
    <AriaCalendarGridHeader>
      {(day) => <CalendarHeaderCell className='text-xs font-semibold text-muted-foreground'>{day}</CalendarHeaderCell>}
    </AriaCalendarGridHeader>
  )
}

export interface RangeCalendarProps<T extends DateValue> extends AriaRangeCalendarProps<T> {
  errorMessage?: string
}

const cellRangeStyles = tv({
  extend: focusRing,
  base: 'flex size-full items-center justify-center rounded-md text-foreground forced-color-adjust-none',
  variants: {
    selectionState: {
      single:
        'rounded-md bg-accent text-accent-foreground group-invalid:bg-destructive/10 group-invalid:text-destructive dark:group-invalid:bg-destructive/20 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:group-invalid:bg-[Mark]',
      none: 'group-hover:bg-muted group-pressed:bg-accent group-pressed:text-accent-foreground',
      middle: [
        'group-hover:bg-accent/20 dark:group-hover:bg-accent/40 forced-colors:group-hover:bg-[Highlight]',
        'group-invalid:group-hover:bg-destructive/10 group-invalid:group-hover:text-destructive dark:group-invalid:group-hover:bg-destructive/20 forced-colors:group-invalid:group-hover:bg-[Mark]',
        'group-pressed:bg-accent group-pressed:text-accent-foreground forced-colors:text-[HighlightText] forced-colors:group-pressed:bg-[Highlight]',
        'group-invalid:group-pressed:bg-destructive/10 dark:group-invalid:group-pressed:bg-destructive/20 forced-colors:group-invalid:group-pressed:bg-[Mark]',
      ],
      start:
        'rounded-e-none bg-accent text-accent-foreground group-invalid:bg-destructive/10 group-invalid:text-destructive dark:group-invalid:bg-destructive/20 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:group-invalid:bg-[Mark] [td:last-child_&]:rounded-e-md',
      end: 'rounded-s-none bg-accent text-accent-foreground group-invalid:bg-destructive/10 group-invalid:text-destructive dark:group-invalid:bg-destructive/20 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:group-invalid:bg-[Mark] [td:first-child_&]:rounded-s-md',
    },
    isDisabled: {
      true: 'opacity-50',
    },
  },
})

function RangeCalendar<T extends DateValue>({ errorMessage, ...props }: RangeCalendarProps<T>) {
  let { direction } = useLocale()
  let months = props.visibleDuration?.months || 1
  return (
    <AriaRangeCalendar
      {...props}
      className={cx(props.className, 'flex w-full max-w-fit gap-3 overflow-auto p-1 font-sans')}
    >
      {Array.from({ length: months }, (_, i) => (
        <div key={i} className='@container flex w-[calc(9*var(--spacing)*7)] flex-col'>
          <header className='mb-4 flex h-8 items-center gap-1'>
            {i === 0 && (
              <Button variant='ghost' slot='previous'>
                {direction === 'rtl' ? <IconChevronRight aria-hidden /> : <IconChevronLeft aria-hidden />}
              </Button>
            )}
            {months > 1 ? (
              <CalendarHeading
                offset={{ months: i }}
                className='flex-1 text-center font-sans text-base font-semibold text-foreground [font-variation-settings:normal]'
              />
            ) : (
              <div className='grid w-full grid-cols-2 gap-1'>
                <CalendarMonthPicker>
                  {(props) => <Select {...props}>{(item) => <SelectItem>{item.formatted}</SelectItem>}</Select>}
                </CalendarMonthPicker>
                <CalendarYearPicker>
                  {(props) => <Select {...props}>{(item) => <SelectItem>{item.formatted}</SelectItem>}</Select>}
                </CalendarYearPicker>
              </div>
            )}
            {i === months - 1 && (
              <Button variant='ghost' slot='next'>
                {direction === 'rtl' ? <IconChevronLeft aria-hidden /> : <IconChevronRight aria-hidden />}
              </Button>
            )}
          </header>
          <CalendarGrid offset={{ months: i }} className='border-spacing-0 [&_td]:px-0 [&_td]:py-px'>
            <CalendarGridHeader />
            <CalendarGridBody>
              {(date) => (
                <CalendarCell
                  date={date}
                  className='group aspect-square w-[calc(100cqw/7)] cursor-default text-sm outline-hidden [-webkit-tap-highlight-color:transparent] outside-month:text-muted-foreground selected:bg-accent/20 invalid:selected:bg-destructive/10 invalid:selected:text-destructive dark:selected:bg-accent/40 dark:invalid:selected:bg-destructive/20 forced-colors:selected:bg-[Highlight] forced-colors:invalid:selected:bg-[Mark] selection-start:rounded-s-md selection-end:rounded-e-md [td:first-child_&]:rounded-s-md [td:last-child_&]:rounded-e-md'
                >
                  {({ formattedDate, isSelected, isSelectionStart, isSelectionEnd, isFocusVisible, isDisabled }) => (
                    <span
                      className={cellRangeStyles({
                        selectionState:
                          isSelected && isSelectionStart && !isSelectionEnd
                            ? 'start'
                            : isSelected && isSelectionEnd && !isSelectionStart
                              ? 'end'
                              : isSelected && isSelectionStart && isSelectionEnd
                                ? 'single'
                                : isSelected && !isSelectionStart && !isSelectionEnd
                                  ? 'middle'
                                  : 'none',
                        isDisabled,
                        isFocusVisible,
                      })}
                    >
                      {formattedDate}
                    </span>
                  )}
                </CalendarCell>
              )}
            </CalendarGridBody>
          </CalendarGrid>
        </div>
      ))}
      {errorMessage && (
        <Text slot='errorMessage' className='text-sm text-red-600'>
          {errorMessage}
        </Text>
      )}
    </AriaRangeCalendar>
  )
}

export { Calendar, RangeCalendar }
