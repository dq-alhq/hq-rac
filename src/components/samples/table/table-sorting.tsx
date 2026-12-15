import { useState } from 'react'
import { type SortDescriptor } from 'react-aria-components/Table'

import { Table } from '@/components/ui/table'

const rows = [
  { id: 1, name: 'Charizard', type: 'Fire, Flying', level: 67 },
  { id: 2, name: 'Blastoise', type: 'Water', level: 56 },
  { id: 3, name: 'Venusaur', type: 'Grass, Poison', level: 83 },
  { id: 4, name: 'Pikachu', type: 'Electric', level: 100 },
]

export default () => {
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  })

  let sortedRows = rows
  if (sortDescriptor) {
    const column = sortDescriptor.column as keyof (typeof rows)[0]
    sortedRows = rows.toSorted((a, b) => {
      const first = a[column]
      const second = b[column]
      let cmp = first < second ? -1 : first > second ? 1 : 0
      if (sortDescriptor.direction === 'descending') {
        cmp = -cmp
      }
      return cmp
    })
  }

  return (
    <Table aria-label='Favorite pokemon' sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
      <Table.Header>
        <Table.Column id='name' isRowHeader allowsSorting>
          Name
        </Table.Column>
        <Table.Column id='type' allowsSorting>
          Type
        </Table.Column>
        <Table.Column id='level' allowsSorting>
          Level
        </Table.Column>
      </Table.Header>
      <Table.Body items={sortedRows}>
        {(item) => (
          <Table.Row>
            <Table.Cell>{item.name}</Table.Cell>
            <Table.Cell>{item.type}</Table.Cell>
            <Table.Cell>{item.level}</Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  )
}
