import type { Selection } from 'react-aria-components/TagGroup'

import { useState } from 'react'

import { TagGroup } from '@/components/ui/tag-group'

export default () => {
  const [selected, setSelected] = useState<Selection>(new Set())

  return (
    <div className='flex flex-col gap-4'>
      <TagGroup
        label='Amenities'
        selectionMode='multiple'
        selectionBehavior='replace'
        selectedKeys={selected}
        onAction={(key) => alert(`Clicked ${key}`)}
        onSelectionChange={setSelected}
      >
        <TagGroup.Item id='laundry'>Laundry</TagGroup.Item>
        <TagGroup.Item id='fitness'>Fitness center</TagGroup.Item>
        <TagGroup.Item id='parking' isDisabled>
          Parking
        </TagGroup.Item>
        <TagGroup.Item id='pool'>Swimming pool</TagGroup.Item>
        <TagGroup.Item id='breakfast'>Breakfast</TagGroup.Item>
      </TagGroup>
      <p>Current selection: {selected === 'all' ? 'all' : [...selected].join(', ')}</p>
    </div>
  )
}
