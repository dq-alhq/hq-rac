import { IconCurrencyDollar } from '@tabler/icons-react'

import { NumberField } from '@/components/ui/field'

export default () => {
  return (
    <div className='flex w-full flex-col gap-2'>
      <NumberField label='Quantity' placeholder='20' />
      <NumberField
        prefix={<IconCurrencyDollar />}
        label='Price'
        placeholder='100.00'
        description='Please enter the price'
      />

      <p>State</p>
      <NumberField isReadOnly label='Readonly' defaultValue={10} />
      <NumberField isInvalid label='Invalid' defaultValue={10} errorMessage='This field is invalid' />
      <NumberField isDisabled label='Disabled' defaultValue={10} />
    </div>
  )
}
