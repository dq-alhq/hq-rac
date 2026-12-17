import { Checkbox } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <Checkbox name='term' isDisabled>
        Accept Terms and Conditions
      </Checkbox>
    </Form>
  )
}
