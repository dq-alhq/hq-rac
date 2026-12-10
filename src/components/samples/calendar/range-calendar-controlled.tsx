import { parseDate, getLocalTimeZone } from '@internationalized/date'
import { useState } from 'react'
import { useDateFormatter } from 'react-aria/useDateFormatter'

import { RangeCalendar } from '@/components/ui/calendar'

export default () => {
  const [range, setRange] = useState({
    start: parseDate('2025-02-03'),
    end: parseDate('2025-02-12'),
  })
  const formatter = useDateFormatter({ dateStyle: 'long' })

  return (
    <>
      <RangeCalendar value={range} onChange={setRange} />
      <p>
        Selected range:{' '}
        {formatter.formatRange(range.start.toDate(getLocalTimeZone()), range.end.toDate(getLocalTimeZone()))}
      </p>
    </>
  )
}
