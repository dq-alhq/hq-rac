import { Table } from '@/components/ui/table'

export default () => {
  return (
    <Table treeColumn='name' aria-label='Files' selectionMode='multiple'>
      <Table.Header>
        <Table.Column id='name' isRowHeader>
          Name
        </Table.Column>
        <Table.Column id='type'>Type</Table.Column>
        <Table.Column id='date'>Date Modified</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row id='games'>
          <Table.Cell>Games</Table.Cell>
          <Table.Cell>Folder</Table.Cell>
          <Table.Cell>6/7/2023</Table.Cell>
          <Table.Row id='mario'>
            <Table.Cell>Mario Kart</Table.Cell>
            <Table.Cell>Game</Table.Cell>
            <Table.Cell>8/27/1992</Table.Cell>
          </Table.Row>
          <Table.Row id='tetris'>
            <Table.Cell>Tetris</Table.Cell>
            <Table.Cell>Game</Table.Cell>
            <Table.Cell>1/27/1988</Table.Cell>
          </Table.Row>
          <Table.Row id='pacman'>
            <Table.Cell>Pac-Man</Table.Cell>
            <Table.Cell>Game</Table.Cell>
            <Table.Cell>5/22/1980</Table.Cell>
          </Table.Row>
        </Table.Row>
        <Table.Row id='apps'>
          <Table.Cell>Applications</Table.Cell>
          <Table.Cell>Folder</Table.Cell>
          <Table.Cell>4/7/2025</Table.Cell>
          <Table.Row id='ps'>
            <Table.Cell>Photoshop</Table.Cell>
            <Table.Cell>Application</Table.Cell>
            <Table.Cell>2/19/1990</Table.Cell>
          </Table.Row>
          <Table.Row id='premiere'>
            <Table.Cell>Premiere</Table.Cell>
            <Table.Cell>Application</Table.Cell>
            <Table.Cell>9/24/2003</Table.Cell>
          </Table.Row>
          <Table.Row id='lightroom'>
            <Table.Cell>Lightroom</Table.Cell>
            <Table.Cell>Application</Table.Cell>
            <Table.Cell>10/18/2017</Table.Cell>
          </Table.Row>
        </Table.Row>
        <Table.Row id='report'>
          <Table.Cell>2024 Financial Report</Table.Cell>
          <Table.Cell>PDF Document</Table.Cell>
          <Table.Cell>12/30/2024</Table.Cell>
        </Table.Row>
        <Table.Row id='job'>
          <Table.Cell>Job Posting</Table.Cell>
          <Table.Cell>Text Document</Table.Cell>
          <Table.Cell>1/18/2025</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  )
}
