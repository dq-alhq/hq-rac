'use client'

import type { ReactNode } from 'react'

import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import {
  Button,
  CalendarCell,
  type CalendarCellRenderProps,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  CalendarHeading,
  CalendarMonthPicker,
  type CalendarProps,
  CalendarYearPicker,
  type DateValue,
  Calendar as AriaCalendar,
} from 'react-aria-components/Calendar'
import { RangeCalendar as AriaRangeCalendar, type RangeCalendarProps } from 'react-aria-components/RangeCalendar'

import { Select } from './select'

const cellStyles = cva(
  'group/day relative mt-2 flex aspect-square w-(--cell-size) flex-col items-center justify-center rounded-(--cell-radius) text-center text-sm select-none hover:bg-muted data-selected:bg-accent data-selected:text-accent-foreground data-selected:hover:bg-accent/80 data-selected:not-data-selection-end:not-data-selection-start:data-[range=true]:rounded-none',
  {
    variants: {
      showWeekNumber: {
        false: '[&:is(:first-child>[data-selected=true])>div]:rounded-l-(--cell-radius)',
        true: '[&:is(:nth-child(2)>[data-selected=true])>div]:rounded-l-(--cell-radius)',
      },
      isToday: {
        true: 'after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:z-10 after:size-0.75 after:-translate-x-1/2 after:rounded-full after:bg-primary focus-visible:after:bg-primary-foreground data-selected:after:bg-primary-foreground',
      },
      isSelectionStart: {
        true: 'relative isolate z-0 rounded-s-(--cell-radius) not-data-selection-end:rounded-e-none',
      },
      isSelectionEnd: {
        true: 'relative isolate z-0 rounded-e-(--cell-radius) not-data-selection-start:rounded-s-none',
      },
      isUnavailable: {
        true: 'text-muted-foreground opacity-50',
      },
      isDisabled: {
        true: 'text-muted-foreground opacity-50',
      },
      isOutsideMonth: {
        true: 'text-muted-foreground',
      },
      isInvalid: {
        true: 'bg-destructive/10 text-destructive dark:bg-destructive/20',
      },
    },
  },
)

const Calendar = <T extends DateValue, M extends 'single' | 'multiple' = 'single'>(
  props: Omit<CalendarProps<T, M>, 'visibleDuration'> & {
    captionLayout?: 'label' | 'dropdown'
    numberOfMonths?: number
    showWeekNumber?: boolean
    headerFormat?: Intl.DateTimeFormatOptions
    renderCell?: (
      renderProps: CalendarCellRenderProps & {
        defaultChildren: ReactNode
      },
    ) => ReactNode
  },
) => (
  <AriaCalendar
    {...props}
    className={cn(
      'group/calendar w-fit bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent',
      props.className,
    )}
    data-slot='calendar'
    visibleDuration={{ months: props.numberOfMonths || 1 }}
  >
    <CalendarInner {...props} />
  </AriaCalendar>
)

const RangeCalendar = <T extends DateValue>(
  props: RangeCalendarProps<T> & {
    captionLayout?: 'label' | 'dropdown'
    headerFormat?: Intl.DateTimeFormatOptions
    numberOfMonths?: number
    showWeekNumber?: boolean
    renderCell?: (
      renderProps: CalendarCellRenderProps & {
        defaultChildren: ReactNode
      },
    ) => ReactNode
  },
) => (
  <AriaRangeCalendar
    {...props}
    className={cn(
      'group/calendar w-fit bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent',
      props.className,
    )}
    data-slot='calendar'
    visibleDuration={{ months: props.numberOfMonths || 1 }}
  >
    <CalendarInner {...props} isRange />
  </AriaRangeCalendar>
)

const CalendarInner = ({
  captionLayout = 'label',
  numberOfMonths = 1,
  showWeekNumber = false,
  headerFormat,
  renderCell,
  isRange,
}: {
  captionLayout?: 'label' | 'dropdown'
  numberOfMonths?: number
  showWeekNumber?: boolean
  headerFormat?: Intl.DateTimeFormatOptions
  renderCell?: (renderProps: CalendarCellRenderProps & { defaultChildren: ReactNode }) => ReactNode
  isRange?: boolean
}) => (
  <div className='relative flex flex-col gap-4 md:flex-row'>
    <header className='absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1'>
      <Button
        className='flex size-(--cell-size) items-center justify-center rounded-(--cell-radius) select-none hover:bg-muted aria-disabled:opacity-50 data-pressed:bg-muted'
        slot='previous'
      >
        <IconChevronLeft className='size-4 rtl:rotate-180' />
      </Button>
      <Button
        className='flex size-(--cell-size) items-center justify-center rounded-(--cell-radius) select-none hover:bg-muted aria-disabled:opacity-50 data-pressed:bg-muted'
        slot='next'
      >
        <IconChevronRight className='size-4 rtl:rotate-180' />
      </Button>
    </header>
    {Array.from({ length: numberOfMonths }, (_, i) => (
      <div className='flex w-full flex-col gap-4' key={i}>
        <div className='flex h-(--cell-size) w-full items-center justify-center gap-1 px-(--cell-size)'>
          {captionLayout === 'dropdown' && numberOfMonths === 1 ? (
            <div className='flex w-full divide-x *:w-full **:data-[slot=indicator]:hidden **:data-[slot=value]:*:justify-center'>
              <CalendarMonthPicker data-slot='field'>
                {(props) => (
                  <Select
                    className='*:data-[slot=control]:rounded-e-none *:data-[slot=control]:border-e-transparent'
                    {...props}
                  >
                    {(item) => <Select.Item>{item.formatted}</Select.Item>}
                  </Select>
                )}
              </CalendarMonthPicker>
              <CalendarYearPicker data-slot='field'>
                {(props) => (
                  <Select
                    className='*:data-[slot=control]:rounded-s-none *:data-[slot=control]:border-s-transparent'
                    {...props}
                  >
                    {(item) => <Select.Item>{item.formatted}</Select.Item>}
                  </Select>
                )}
              </CalendarYearPicker>
            </div>
          ) : (
            <CalendarHeading className='text-sm font-medium select-none' format={headerFormat} offset={{ months: i }} />
          )}
        </div>
        <CalendarGrid
          className='w-full border-collapse [&_td:first-child]:*:rounded-s-(--cell-radius)! [&_td:last-child]:*:rounded-e-(--cell-radius)!'
          offset={{ months: i }}
        >
          <CalendarGridHeader>
            {(day) => (
              <CalendarHeaderCell className='rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none'>
                {day}
              </CalendarHeaderCell>
            )}
          </CalendarGridHeader>
          <CalendarGridBody>
            {(date) => (
              <CalendarCell
                data-range={isRange}
                className={(renderProps) => cellStyles({ ...renderProps, showWeekNumber })}
                date={date}
              >
                {(renderProps) => (renderCell ? renderCell(renderProps) : renderProps.defaultChildren)}
              </CalendarCell>
            )}
          </CalendarGridBody>
        </CalendarGrid>
      </div>
    ))}
  </div>
)

export { Calendar, RangeCalendar }
