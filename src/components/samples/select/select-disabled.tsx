'use client'

import { Select } from '@/components/ui/select'

const software = [
  { id: 1, name: 'Adobe Photoshop' },
  { id: 2, name: 'Adobe Illustrator' },
  { id: 3, name: 'Adobe InDesign' },
]

export default () => {
  return (
    <Select isDisabled placeholder='Select a software' items={software}>
      {(item) => (
        <Select.Item id={item.id} textValue={item.name}>
          {item.name}
        </Select.Item>
      )}
    </Select>
  )
}
