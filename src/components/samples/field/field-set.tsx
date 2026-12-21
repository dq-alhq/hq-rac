import { IconMail, IconUser } from '@tabler/icons-react'

import { Description, FieldSet, Legend } from '@/components/ui/field'
import { NumberField } from '@/components/ui/field'
import { SearchField } from '@/components/ui/field'
import { PasswordField, TextareaField, TextField } from '@/components/ui/field'

export default () => {
  return (
    <FieldSet>
      <Legend>Register</Legend>
      <Description>Fill in the form below to register.</Description>
      <TextField prefix={<IconMail />} label='Email' placeholder='Enter your email' type='email' />
      <PasswordField label='Password' placeholder='Enter your password' />
      <TextField prefix={<IconUser />} label='Username' placeholder='Enter your username' />
      <NumberField prefix={<IconUser />} label='Age' placeholder='Enter your age' minValue={0} maxValue={120} />
      <TextareaField label='Bio' placeholder='Tell us about yourself' />
      <SearchField label='Search' placeholder='Search...' />
      <TextField label='Website' placeholder='Enter your website' prefix='https://' suffix='.com' />
    </FieldSet>
  )
}
