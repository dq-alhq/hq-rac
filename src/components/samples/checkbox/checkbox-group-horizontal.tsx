import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'

export default () => {
  return (
    <div>
      <CheckboxGroup orientation='horizontal' label='Email Notification Preferences'>
        <Checkbox value='product'>Product Updates</Checkbox>
        <Checkbox value='security'>Security Alerts</Checkbox>
        <Checkbox value='marketing'>Marketing Emails</Checkbox>
      </CheckboxGroup>
    </div>
  )
}
