import { Checkbox } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <Checkbox name='term' isInvalid>
        Accept Terms and Conditions
      </Checkbox>
    </Form>
  )
}
