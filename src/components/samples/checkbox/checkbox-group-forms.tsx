import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        alert('Selected notifications: ' + formData.getAll('notifications'))
      }}
    >
      <CheckboxGroup name='notifications' label='Email Notification Preferences'>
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
      <Button type='submit'>Submit</Button>
    </Form>
  )
}
