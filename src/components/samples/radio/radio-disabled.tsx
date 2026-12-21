import { Radio, RadioGroup } from '@/components/ui/radio'

export default () => {
  return (
    <div className='space-y-4'>
      <RadioGroup label='Favorite pet' name='pet' isDisabled>
        <Radio value='dog'>Dog</Radio>
        <Radio value='cat'>Cat</Radio>
        <Radio value='dragon'>Dragon</Radio>
      </RadioGroup>
      <RadioGroup label='Favorite pet' name='pet'>
        <Radio value='dog'>Dog</Radio>
        <Radio value='cat' isDisabled>
          Cat
        </Radio>
        <Radio value='dragon'>Dragon</Radio>
      </RadioGroup>
    </div>
  )
}
