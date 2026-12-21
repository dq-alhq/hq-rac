import { Button } from '@/components/ui/button'
import { DatePicker } from '@/components/ui/date-field'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        alert(`Date: ${formData.get('date')}`)
      }}
    >
      <DatePicker isRequired label='Date' name='date' />
      <Button type='submit'>Submit</Button>
    </Form>
  )
}
