import { Checkbox } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <Checkbox name='term' description='By checking this box, you agree to the terms and conditions'>
        Accept Terms and Conditions
      </Checkbox>
    </Form>
  )
}
