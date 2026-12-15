'use client'

import { CalendarDate } from '@internationalized/date'
import { useState } from 'react'
import { I18nProvider } from 'react-aria-components'

import { Calendar } from '@/components/ui/calendar'

export default () => {
  const [date, setDate] = useState<CalendarDate | undefined>(new CalendarDate(2025, 6, 12))

  return (
    <I18nProvider locale='ar-SA-u-ca-islamic-umalqura'>
      <Calendar captionLayout='dropdown' value={date} onChange={setDate} className='rounded-lg border' />
    </I18nProvider>
  )
}
