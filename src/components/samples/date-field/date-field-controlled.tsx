'use client'

import { getLocalTimeZone, parseDate, today, type CalendarDate } from '@internationalized/date'
import { useState } from 'react'

import { DateField } from '@/components/ui/date-field'

export default () => {
  const [date, setDate] = useState<CalendarDate>(parseDate(today(getLocalTimeZone()).toString()))
  return (
    <div className='space-y-4'>
      <DateField label='Date' value={date} onChange={(v) => setDate(v!)} />
      <p>Date: {date?.toString()}</p>
    </div>
  )
}
