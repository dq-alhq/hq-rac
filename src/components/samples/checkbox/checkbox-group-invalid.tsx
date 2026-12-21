import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form>
      <CheckboxGroup
        name='notification'
        label='Email Notification Preferences'
        isInvalid
        errorMessage='You must select at least one notification preference.'
      >
        <Checkbox value='product' description='Get notified about new features and improvements'>
          Product Updates
        </Checkbox>
        <Checkbox value='security' description='Important notifications about your account safety'>
          Security Alerts
        </Checkbox>
        <Checkbox value='marketing' description='Receive promotions, offers, and newsletters'>
          Marketing Emails
        </Checkbox>
      </CheckboxGroup>
    </Form>
  )
}
