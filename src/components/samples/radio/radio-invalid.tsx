import { Radio, RadioGroup } from '@/components/ui/radio'

export default () => {
  return (
    <RadioGroup label='Favorite pet' name='pet' isInvalid>
      <Radio value='dog'>Dog</Radio>
      <Radio value='cat'>Cat</Radio>
      <Radio value='dragon'>Dragon</Radio>
    </RadioGroup>
  )
}
