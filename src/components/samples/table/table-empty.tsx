import { Table } from '@/components/ui/table'

export default () => {
  return (
    <Table aria-label='Search results'>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Date Modified</Table.Column>
      </Table.Header>
      <Table.Body renderEmptyState={() => 'No results found.'}>{[]}</Table.Body>
    </Table>
  )
}
