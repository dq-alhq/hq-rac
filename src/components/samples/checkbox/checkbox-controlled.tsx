import { useState } from 'react'

import { Checkbox } from '@/components/ui/checkbox'

export default () => {
  const [checked, setChecked] = useState<boolean>(false)
  return (
    <>
      <Checkbox isSelected={checked} onChange={setChecked}>
        Accept Terms and Conditions
      </Checkbox>
      <div className='mt-4'>
        <p>
          Checkbox is <strong>{checked ? 'checked' : 'unchecked'}</strong>
        </p>
      </div>
    </>
  )
}
