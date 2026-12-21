import { IconMail, IconWorld } from '@tabler/icons-react'

import { TextField } from '@/components/ui/field'

export default () => {
  return (
    <div className='flex w-full flex-col gap-2'>
      <TextField label='Name' placeholder='Your name' />
      <TextField
        prefix={<IconMail />}
        suffix='@example.com'
        label='Email'
        placeholder='yoursafeemail'
        description='Please enter your email'
      />
      <TextField
        prefix={<IconWorld />}
        label='Website'
        placeholder='www.example.com'
        description='Please enter your website'
      />
      <TextField label='Phone' placeholder='Your phone number' prefix='+62' />

      <TextField isReadOnly label='Readonly' defaultValue='Readonly Field' />
      <TextField isInvalid label='Invalid' defaultValue='Invalid Field' errorMessage='This field is invalid' />
      <TextField isDisabled label='Disabled' defaultValue='Disabled Field' />
    </div>
  )
}
