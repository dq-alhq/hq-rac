'use client'

import { useState } from 'react'

import { ListBox, type Selection } from '@/components/ui/list-box'

export default function ListBoxControlledDemo() {
  const [selected, setSelected] = useState<Selection>(new Set([1]))
  return (
    <div className='space-y-4'>
      <ListBox
        aria-label='Fruits'
        items={fruits}
        onSelectionChange={setSelected}
        selectedKeys={selected}
        selectionMode='single'
      >
        {(fruit) => (
          <ListBox.Item id={fruit.id} textValue={fruit.name}>
            {fruit.name}
          </ListBox.Item>
        )}
      </ListBox>

      {selected && (
        <p className='[&>strong]:text-fg mt-4 block [&>strong]:font-medium'>
          Selected: <strong>{selected}</strong>
        </p>
      )}
    </div>
  )
}

const fruits = [
  {
    id: 1,
    name: 'Apple',
  },
  {
    id: 2,
    name: 'Banana',
  },
  {
    id: 3,
    name: 'Orange',
  },
  {
    id: 4,
    name: 'Strawberry',
  },
  {
    id: 5,
    name: 'Grapes',
  },
  {
    id: 6,
    name: 'Mango',
  },
  {
    id: 7,
    name: 'Pineapple',
  },
]
