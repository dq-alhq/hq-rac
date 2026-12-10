import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'

export default () => {
  return (
    <div>
      <CheckboxGroup label='Email Notification Preferences'>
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
    </div>
  )
}
