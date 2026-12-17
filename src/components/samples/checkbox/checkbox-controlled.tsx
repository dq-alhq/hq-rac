import { useState } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'

export default () => {
  const [checked, setChecked] = useState<boolean>(false)
  return (
    <Form>
      <Checkbox name='term' isSelected={checked} onChange={setChecked}>
        Accept Terms and Conditions
      </Checkbox>
      <div className='mt-4'>
        <p>
          Checkbox is <strong>{checked ? 'checked' : 'unchecked'}</strong>
        </p>
      </div>
    </Form>
  )
}
