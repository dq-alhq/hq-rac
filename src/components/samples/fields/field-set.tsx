import { IconCalendar, IconMail, IconUser } from '@tabler/icons-react'

import { ComboBox } from '@/components/ui/combo-box'
import { DateField, DatePicker, DateRangePicker, TimeField } from '@/components/ui/date-field'
import { Description, FieldSet, Legend } from '@/components/ui/field'
import { NumberField } from '@/components/ui/number-field'
import { SearchField } from '@/components/ui/search-field'
import { Select } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { PasswordField, TextAreaField, TextField } from '@/components/ui/text-field'

import ComboBoxMultiple from '../combo-box/combo-box-multiple'

export default () => {
  return (
    <FieldSet>
      <Legend>Register</Legend>
      <Description>Fill in the form below to register.</Description>
      <TextField prefix={<IconMail />} label='Email' placeholder='Enter your email' type='email' />
      <PasswordField label='Password' placeholder='Enter your password' />
      <TextField prefix={<IconUser />} label='Username' placeholder='Enter your username' />
      <NumberField prefix={<IconUser />} label='Age' placeholder='Enter your age' minValue={0} maxValue={120} />
      <TextAreaField label='Bio' placeholder='Tell us about yourself' />
      <SearchField label='Search' placeholder='Search...' />
      <TextField label='Website' placeholder='Enter your website' prefix='https://' suffix='.com' />
      <DateField prefix={<IconCalendar />} label='Date of Birth' />
      <DatePicker label='Select a date' prefix={<IconCalendar />} />
      <DateRangePicker label='Select a date range' prefix={<IconCalendar />} />
      <TimeField label='Preferred Time' />
      <SelectField />
      <ComboBoxField />
      <ComboBoxMultiple />
      <Switch defaultSelected>Subscribe to newsletter</Switch>
    </FieldSet>
  )
}

const SelectField = () => {
  return (
    <Select isSearchable label='Favorite Animal'>
      <Select.Item>Aardvark</Select.Item>
      <Select.Item>Cat</Select.Item>
      <Select.Item>Dog</Select.Item>
      <Select.Item>Snake</Select.Item>
    </Select>
  )
}

const ComboBoxField = () => {
  return (
    <ComboBox label='Most Favorite Distro' placeholder='Select distro'>
      <ComboBox.Item>Aardvark</ComboBox.Item>
      <ComboBox.Item>Cat</ComboBox.Item>
      <ComboBox.Item>Dog</ComboBox.Item>
      <ComboBox.Item>Snake</ComboBox.Item>
    </ComboBox>
  )
}
