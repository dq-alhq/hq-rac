import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <Checkbox
        name='terms'
        value='agree'
        isRequired
        description='By clicking this checkbox, you agree to the terms and conditions.'
      >
        Accept terms and conditions
      </Checkbox>
      <Button type='submit'>Submit</Button>
    </Form>
  )
}
