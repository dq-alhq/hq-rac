'use client'

import { Autocomplete } from '@/components/ui/autocomplete'
import { Card } from '@/components/ui/card'
import { SearchField } from '@/components/ui/field'
import { Table } from '@/components/ui/table'

const users = [
  {
    id: '1',
    name: 'Justice Larkin',
    email: 'justice.larkin@example.com',
    role: 'Admin',
    status: 'Active',
    joined: '2022-01-15',
  },
  {
    id: '2',
    name: 'Megan Smith',
    email: 'megan.smith@example.com',
    role: 'Editor',
    status: 'Active',
    joined: '2022-03-12',
  },
  {
    id: '3',
    name: 'Daniel Wu',
    email: 'daniel.wu@example.com',
    role: 'Viewer',
    status: 'Inactive',
    joined: '2022-04-08',
  },
  {
    id: '4',
    name: 'Sophia Hernandez',
    email: 'sophia.hernandez@example.com',
    role: 'Admin',
    status: 'Active',
    joined: '2022-05-25',
  },
  {
    id: '5',
    name: 'Liam Johnson',
    email: 'liam.johnson@example.com',
    role: 'Editor',
    status: 'Suspended',
    joined: '2022-06-14',
  },
  {
    id: '6',
    name: 'Emily Brown',
    email: 'emily.brown@example.com',
    role: 'Viewer',
    status: 'Active',
    joined: '2022-07-09',
  },
  {
    id: '7',
    name: 'Noah Miller',
    email: 'noah.miller@example.com',
    role: 'Admin',
    status: 'Active',
    joined: '2022-08-02',
  },
  {
    id: '8',
    name: 'Ava Wilson',
    email: 'ava.wilson@example.com',
    role: 'Editor',
    status: 'Inactive',
    joined: '2022-09-19',
  },
  {
    id: '9',
    name: 'Ethan Davis',
    email: 'ethan.davis@example.com',
    role: 'Viewer',
    status: 'Active',
    joined: '2022-10-21',
  },
  {
    id: '10',
    name: 'Olivia Martinez',
    email: 'olivia.martinez@example.com',
    role: 'Editor',
    status: 'Active',
    joined: '2022-11-30',
  },
]

export default function TableDemo() {
  return (
    <Card>
      <Autocomplete>
        <Card.Header>
          <Card.Action>
            <SearchField aria-label='Search' />
          </Card.Action>
        </Card.Header>
        <Card.Content>
          <Table aria-label='Users'>
            <Table.Header>
              <Table.Column className='w-0'>#</Table.Column>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Email</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Status</Table.Column>
              <Table.Column>Joined</Table.Column>
            </Table.Header>
            <Table.Body items={users}>
              {(item) => (
                <Table.Row id={item.id}>
                  <Table.Cell>{item.id}</Table.Cell>
                  <Table.Cell>{item.name}</Table.Cell>
                  <Table.Cell>{item.email}</Table.Cell>
                  <Table.Cell>{item.role}</Table.Cell>
                  <Table.Cell>{item.status}</Table.Cell>
                  <Table.Cell>{item.joined}</Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table>
        </Card.Content>
      </Autocomplete>
    </Card>
  )
}
