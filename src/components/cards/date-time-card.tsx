import { RangeCalendar } from '../ui/calendar'
import { Card } from '../ui/card'
import { DatePicker, DateRangePicker } from '../ui/date-field'
import { FieldGroup } from '../ui/field'

export const DateTimeCard = () => {
  return (
    <>
      <Card>
        <Card.Content>
          <FieldGroup>
            <DatePicker aria-label='Date Picker' />
            <DateRangePicker aria-label='Date Range Picker' />
          </FieldGroup>
        </Card.Content>
      </Card>
      <Card className='w-full p-0'>
        <Card.Content className='flex items-center justify-center'>
          <RangeCalendar captionLayout='dropdown' />
        </Card.Content>
      </Card>
    </>
  )
}
