'use client'

import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'

export default () => {
  const [date, setDate] = useState<CalendarDate | undefined>(new CalendarDate(new Date().getFullYear(), 2, 12))
  const [currentMonth, setCurrentMonth] = useState<CalendarDate>(
    new CalendarDate(new Date().getFullYear(), new Date().getMonth() + 1, 1),
  )

  return (
    <div className='flex divide-x rounded-lg border'>
      <div className='flex flex-col gap-1 p-2'>
        {[
          { label: 'Today', value: 0 },
          { label: 'Tomorrow', value: 1 },
          { label: 'In 3 days', value: 3 },
          { label: 'In a week', value: 7 },
          { label: 'In 2 weeks', value: 14 },
          { label: 'In a month', value: 30 },
        ].map((preset) => (
          <Button
            key={preset.value}
            variant='outline'
            size='sm'
            className='flex-1'
            onPress={() => {
              const newDate = today(getLocalTimeZone()).add({
                days: preset.value,
              })
              setDate(newDate)
              setCurrentMonth(newDate)
            }}
          >
            {preset.label}
          </Button>
        ))}
      </div>
      <div className='p-2'>
        <Calendar
          value={date}
          onChange={setDate}
          focusedValue={currentMonth}
          onFocusChange={setCurrentMonth}
          weeksInMonth={6}
        />
      </div>
    </div>
  )
}
