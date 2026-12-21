import { useState } from 'react'

import { Radio, RadioGroup } from '@/components/ui/radio'

export default () => {
  const [selectedValue, setSelectedValue] = useState<string | null>(null)
  return (
    <div className='space-y-2'>
      <RadioGroup label='Shipping options' value={selectedValue} onChange={setSelectedValue}>
        <Radio value='standard' description='Delivers in 5-7 business days'>
          Standard Shipping (Free)
        </Radio>
        <Radio value='expedited' description='Delivers in 2-3 business days'>
          Expedited Shipping ($9.99)
        </Radio>
        <Radio value='overnight' description='Next-day delivery'>
          Overnight Shipping ($19.99)
        </Radio>
      </RadioGroup>
      <div className='mt-4'>
        <p>
          Selected shipping option: <strong>{selectedValue}</strong>
        </p>
      </div>
    </div>
  )
}
