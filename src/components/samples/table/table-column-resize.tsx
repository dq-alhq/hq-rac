import { Table } from '@/components/ui/table'

export default () => {
  const rows = [
    {
      id: 1,
      name: '2022 Roadmap Proposal Revision 012822 Copy (2)',
      date: 'November 27, 2022 at 4:56PM',
      size: '214 KB',
    },
    { id: 2, name: 'Budget', date: 'January 27, 2021 at 1:56AM', size: '14 MB' },
    { id: 3, name: 'Welcome Email Template', date: 'July 24, 2022 at 2:48 PM', size: '20 KB' },
    { id: 4, name: 'Job Posting_8301', date: 'May 30, 2025', size: '139 KB' },
  ]
  return (
    <Table allowResize aria-label='Table with resizable columns'>
      <Table.Header>
        <Table.Column id='file' isRowHeader maxWidth={500}>
          File Name
        </Table.Column>
        <Table.Column id='size' defaultWidth={80}>
          Size
        </Table.Column>
        <Table.Column id='date' minWidth={100}>
          Date Modified
        </Table.Column>
      </Table.Header>
      <Table.Body items={rows}>
        {(item) => (
          <Table.Row>
            <Table.Cell>{item.name}</Table.Cell>
            <Table.Cell>{item.size}</Table.Cell>
            <Table.Cell>{item.date}</Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  )
}
