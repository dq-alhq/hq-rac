import { TextareaField } from '@/components/ui/field'

export default () => {
  return (
    <div className='flex w-full flex-col gap-2'>
      <TextareaField label='About' placeholder='Tell us about yourself' />

      <p>State</p>
      <TextareaField isReadOnly label='Readonly' defaultValue='Readonly Field' />
      <TextareaField isInvalid label='Invalid' defaultValue='Invalid Field' errorMessage='This field is invalid' />
      <TextareaField isDisabled label='Disabled' defaultValue='Disabled Field' />
    </div>
  )
}
