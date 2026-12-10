import { parseDate, getLocalTimeZone } from '@internationalized/date'
import { useState } from 'react'
import { useDateFormatter } from 'react-aria/useDateFormatter'

import { Calendar } from '@/components/ui/calendar'

export default () => {
  const [date, setDate] = useState(parseDate('2026-02-03'))
  const formatter = useDateFormatter({ dateStyle: 'full' })

  return (
    <>
      <Calendar value={date} onChange={setDate} />
      <p>Selected date: {formatter.format(date.toDate(getLocalTimeZone()))}</p>
    </>
  )
}
