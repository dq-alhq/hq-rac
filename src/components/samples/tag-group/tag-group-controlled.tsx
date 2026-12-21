'use client'

import type { Selection } from 'react-aria-components'

import { useState } from 'react'

import { TagGroup } from '@/components/ui/tag-group'

const fruitList = [
  { id: '1', name: 'Apple', available: false },
  { id: '2', name: 'Banana', available: true },
  { id: '3', name: 'Cherry', available: true },
  { id: '4', name: 'Date', available: false },
]

export default function TagGroupControlledDemo() {
  const [selected, setSelected] = useState<Selection>(new Set([]))
  return (
    <div>
      <TagGroup
        items={fruitList}
        aria-label='Fruite'
        onSelectionChange={setSelected}
        selectedKeys={selected}
        selectionMode='multiple'
      >
        {(item) => <TagGroup.Item>{item.name}</TagGroup.Item>}
      </TagGroup>

      <p className='mt-2 block text-xs text-muted-foreground [&>strong]:text-foreground'>
        You have selected: <strong>{Array.from(selected).join(', ')}</strong>
      </p>
    </div>
  )
}
