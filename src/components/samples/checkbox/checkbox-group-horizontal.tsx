import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <CheckboxGroup name='notifications' orientation='horizontal' label='Email Notification Preferences'>
        <Checkbox value='product'>Product Updates</Checkbox>
        <Checkbox value='security'>Security Alerts</Checkbox>
        <Checkbox value='marketing'>Marketing Emails</Checkbox>
      </CheckboxGroup>
    </Form>
  )
}
