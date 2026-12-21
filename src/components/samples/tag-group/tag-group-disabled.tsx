'use client'

import { TagGroup } from '@/components/ui/tag-group'

const androidBrands = [
  { id: '1', name: 'Samsung', available: false },
  { id: '2', name: 'OnePlus', available: true },
  { id: '3', name: 'Google', available: true },
  { id: '4', name: 'Xiaomi', available: false },
]

export default () => {
  return (
    <div className='space-y-6'>
      <TagGroup
        disabledKeys={androidBrands.filter((brand) => !brand.available).map((brand) => brand.id)}
        selectionMode='multiple'
        items={androidBrands}
        label='Disabled Key'
      >
        {(item) => <TagGroup.Item>{item.name}</TagGroup.Item>}
      </TagGroup>

      <TagGroup selectionMode='multiple' label='Disabled by Tag' items={androidBrands}>
        {(item) => <TagGroup.Item isDisabled={item.available}>{item.name}</TagGroup.Item>}
      </TagGroup>
    </div>
  )
}
