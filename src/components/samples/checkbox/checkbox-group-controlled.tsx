import { useState } from 'react'

import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  const [checked, setChecked] = useState<string[]>([])
  return (
    <Form>
      <CheckboxGroup name='notification' value={checked} onChange={setChecked} label='Email Notification Preferences'>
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
      <div className='mt-4'>
        <p>
          Selected options: <strong>{checked.join(', ')}</strong>
        </p>
      </div>
    </Form>
  )
}
