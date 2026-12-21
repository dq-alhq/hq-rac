import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/field'
import { Radio, RadioGroup } from '@/components/ui/radio'

export default () => {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        alert('Pet: ' + formData.get('pet'))
      }}
    >
      <RadioGroup label='Favorite pet' name='pet' isRequired>
        <Radio value='dog'>Dog</Radio>
        <Radio value='cat'>Cat</Radio>
        <Radio value='dragon'>Dragon</Radio>
      </RadioGroup>
      <Button type='submit'>Submit</Button>
    </Form>
  )
}
