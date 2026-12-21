import { getLocalTimeZone, today } from '@internationalized/date'

import { DateField } from '@/components/ui/date-field'

export default () => {
  return (
    <DateField
      validate={(date) => (date < today(getLocalTimeZone()) ? 'Pick a future date, please.' : null)}
      label='Date'
    />
  )
}
