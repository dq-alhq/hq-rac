'use client'

import { Radio, RadioGroup } from '@/components/ui/radio'

export default () => {
  return (
    <RadioGroup
      className='min-w-56'
      description="Select how often you'd like to be billed"
      label='Billing Cycle'
      name='billing'
    >
      <Radio value='monthly' description='Billed every month'>
        Monthly
      </Radio>
      <Radio value='quarterly' description='Billed every 3 months'>
        Quarterly
      </Radio>
      <Radio value='yearly' description='Billed once per year with a discount'>
        Yearly
      </Radio>
    </RadioGroup>
  )
}
