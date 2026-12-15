import { useState } from 'react'
import { Collection, type Key } from 'react-aria-components/Collection'

import { Table } from '@/components/ui/table'

const rows = [
  {
    id: '1',
    title: 'Documents',
    type: 'Directory',
    date: '10/20/2025',
    children: [
      {
        id: '2',
        title: 'Project',
        type: 'Directory',
        date: '8/2/2025',
        children: [
          { id: '3', title: 'Weekly Report', type: 'File', date: '7/10/2025', children: [] },
          { id: '4', title: 'Budget', type: 'File', date: '8/20/2025', children: [] },
        ],
      },
    ],
  },
  {
    id: '5',
    title: 'Photos',
    type: 'Directory',
    date: '2/3/2026',
    children: [
      { id: '6', title: 'Image 1', type: 'File', date: '1/23/2026', children: [] },
      { id: '7', title: 'Image 2', type: 'File', date: '2/3/2026', children: [] },
    ],
  },
]

export default () => {
  const [expandedKeys, setExpandedKeys] = useState(new Set<Key>(['1']))

  return (
    <Table aria-label='Files' treeColumn='name' expandedKeys={expandedKeys} onExpandedChange={setExpandedKeys}>
      <Table.Header>
        <Table.Column id='name' isRowHeader>
          Name
        </Table.Column>
        <Table.Column id='type'>Type</Table.Column>
        <Table.Column id='date'>Date Modified</Table.Column>
      </Table.Header>
      <Table.Body items={rows}>
        {function renderItem(item) {
          return (
            <Table.Row id={item.id}>
              <Table.Cell>{item.title}</Table.Cell>
              <Table.Cell>{item.type}</Table.Cell>
              <Table.Cell>{item.date}</Table.Cell>
              {/* recursively render children */}
              <Collection items={item.children}>{renderItem}</Collection>
            </Table.Row>
          )
        }}
      </Table.Body>
    </Table>
  )
}
