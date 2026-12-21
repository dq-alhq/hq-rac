import { Table } from '../ui/table'

export const TableCard = () => {
  return (
    <Table allowResize treeColumn='name' aria-label='Files' selectionMode='multiple'>
      <Table.Header>
        <Table.Column id='name' isRowHeader>
          Name
        </Table.Column>
        <Table.Column id='type'>Type</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row id='games'>
          <Table.Cell>Games</Table.Cell>
          <Table.Cell>Folder</Table.Cell>
          <Table.Row id='mario'>
            <Table.Cell>Mario Kart</Table.Cell>
            <Table.Cell>Game</Table.Cell>
          </Table.Row>
          <Table.Row id='tetris'>
            <Table.Cell>Tetris</Table.Cell>
            <Table.Cell>Game</Table.Cell>
          </Table.Row>
          <Table.Row id='pacman'>
            <Table.Cell>Pac-Man</Table.Cell>
            <Table.Cell>Game</Table.Cell>
          </Table.Row>
        </Table.Row>
        <Table.Row id='apps'>
          <Table.Cell>Applications</Table.Cell>
          <Table.Cell>Folder</Table.Cell>
          <Table.Row id='ps'>
            <Table.Cell>Photoshop</Table.Cell>
            <Table.Cell>Application</Table.Cell>
          </Table.Row>
          <Table.Row id='premiere'>
            <Table.Cell>Premiere</Table.Cell>
            <Table.Cell>Application</Table.Cell>
          </Table.Row>
          <Table.Row id='lightroom'>
            <Table.Cell>Lightroom</Table.Cell>
            <Table.Cell>Application</Table.Cell>
          </Table.Row>
        </Table.Row>
        <Table.Row id='report'>
          <Table.Cell>2024 Financial Report</Table.Cell>
          <Table.Cell>PDF Document</Table.Cell>
        </Table.Row>
        <Table.Row id='job'>
          <Table.Cell>Job Posting</Table.Cell>
          <Table.Cell>Text Document</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  )
}
