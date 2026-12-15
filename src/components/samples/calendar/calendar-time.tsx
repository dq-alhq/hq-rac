'use client'

import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { TimeField } from '@/components/ui/date-field'
import { FieldGroup } from '@/components/ui/field'

export default () => {
  return (
    <Card className='mx-auto w-fit' size='sm'>
      <CardContent>
        <Calendar className='p-0' />
      </CardContent>
      <CardFooter className='border-t bg-card'>
        <FieldGroup>
          <TimeField label='Start Time' />
          <TimeField label='End Time' />
        </FieldGroup>
      </CardFooter>
    </Card>
  )
}
