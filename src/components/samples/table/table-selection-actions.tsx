import type { Selection } from 'react-aria-components/Table'

import { useState } from 'react'

import { Table } from '@/components/ui/table'

export default () => {
  const [selected, setSelected] = useState<Selection>(new Set())

  return (
    <div className='flex flex-col gap-4'>
      <Table
        aria-label='Favorite pokemon'
        selectionMode='multiple'
        selectedKeys={selected}
        onSelectionChange={setSelected}
        onRowAction={(key) => alert(`Clicked ${key}`)}
      >
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
          <Table.Column>Type</Table.Column>
          <Table.Column>Level</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row id='charizard'>
            <Table.Cell>Charizard</Table.Cell>
            <Table.Cell>Fire, Flying</Table.Cell>
            <Table.Cell>67</Table.Cell>
          </Table.Row>
          <Table.Row id='blastoise'>
            <Table.Cell>Blastoise</Table.Cell>
            <Table.Cell>Water</Table.Cell>
            <Table.Cell>56</Table.Cell>
          </Table.Row>
          <Table.Row id='venusaur' isDisabled>
            <Table.Cell>Venusaur</Table.Cell>
            <Table.Cell>Grass, Poison</Table.Cell>
            <Table.Cell>83</Table.Cell>
          </Table.Row>
          <Table.Row id='pikachu'>
            <Table.Cell>Pikachu</Table.Cell>
            <Table.Cell>Electric</Table.Cell>
            <Table.Cell>100</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <p>Current selection: {selected === 'all' ? 'all' : [...selected].join(', ')}</p>
    </div>
  )
}
