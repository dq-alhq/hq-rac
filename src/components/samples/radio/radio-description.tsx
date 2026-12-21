import { Radio, RadioGroup } from '@/components/ui/radio'

export default () => {
  return (
    <RadioGroup description='Select your shipping option' label='Shipping options'>
      <Radio value='standard' description='Delivers in 5-7 business days'>
        Standard Shipping (Free)
      </Radio>
      <Radio value='expedited' description='Delivers in 2-3 business days'>
        Expedited Shipping ($9.99)
      </Radio>
      <Radio value='dragon' description='Next-day delivery'>
        Overnight Shipping ($19.99)
      </Radio>
    </RadioGroup>
  )
}
