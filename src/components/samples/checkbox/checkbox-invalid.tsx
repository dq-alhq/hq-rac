import { Checkbox } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <Checkbox name='term' isInvalid errorMessage='You must accept the terms and conditions to proceed.'>
        Accept Terms and Conditions
      </Checkbox>
    </Form>
  )
}
