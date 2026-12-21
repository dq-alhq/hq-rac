'use client'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/field'
import { Select } from '@/components/ui/select'

const software = [
  { id: 1, name: 'Photoshop' },
  { id: 2, name: 'Illustrator' },
  { id: 3, name: 'InDesign' },
  { id: 4, name: 'After Effects' },
  { id: 5, name: 'Premiere Pro' },
]

export default () => {
  return (
    <Form
      className='w-full'
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        alert(`${formData.get('software')} ${formData.getAll('softwares')}`)
      }}
    >
      <Select name='software' isRequired placeholder='Select a software' label='Multimedia software' items={software}>
        {(item) => (
          <Select.Item id={item.id} textValue={item.name}>
            {item.name}
          </Select.Item>
        )}
      </Select>
      <Select
        name='softwares'
        isRequired
        selectionMode='multiple'
        placeholder='Select softwares'
        label='Multimedia softwares'
        items={software}
      >
        {(item) => (
          <Select.Item id={item.id} textValue={item.name}>
            {item.name}
          </Select.Item>
        )}
      </Select>
      <Button type='submit'>Submit</Button>
    </Form>
  )
}
