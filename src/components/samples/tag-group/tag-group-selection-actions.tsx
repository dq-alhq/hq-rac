import type { Selection } from 'react-aria-components/TagGroup'

import { useState } from 'react'

import { Tag, TagGroup } from '@/components/ui/tag-group'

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
        <Tag id='laundry'>Laundry</Tag>
        <Tag id='fitness'>Fitness center</Tag>
        <Tag id='parking' isDisabled>
          Parking
        </Tag>
        <Tag id='pool'>Swimming pool</Tag>
        <Tag id='breakfast'>Breakfast</Tag>
      </TagGroup>
      <p>Current selection: {selected === 'all' ? 'all' : [...selected].join(', ')}</p>
    </div>
  )
}
