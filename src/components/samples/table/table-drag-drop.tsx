import { Collection } from 'react-aria-components/Collection'
import { useDragAndDrop } from 'react-aria-components/useDragAndDrop'
import { useTreeData } from 'react-aria-components/useTreeData'

import { Table } from '@/components/ui/table'

export default () => {
  const tree = useTreeData({
    initialItems: [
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
    ],
  })

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (_keys, items: typeof tree.items) => items.map((item) => ({ 'text/plain': item.value.title })),
    onMove(e) {
      if (e.target.dropPosition === 'before') {
        tree.moveBefore(e.target.key, e.keys)
      } else if (e.target.dropPosition === 'after') {
        tree.moveAfter(e.target.key, e.keys)
      } else if (e.target.dropPosition === 'on') {
        // Move items to become children of the target
        const targetNode = tree.getItem(e.target.key)
        if (targetNode) {
          const targetIndex = targetNode.children ? targetNode.children.length : 0
          const keyArray = Array.from(e.keys)
          for (let i = 0; i < keyArray.length; i++) {
            tree.move(keyArray[i], e.target.key, targetIndex + i)
          }
        }
      }
    },
  })

  return (
    <Table
      aria-label='Files'
      selectionMode='multiple'
      treeColumn='name'
      defaultExpandedKeys={['5']}
      dragAndDropHooks={dragAndDropHooks}
    >
      <Table.Header>
        <Table.Column id='name' isRowHeader>
          Name
        </Table.Column>
        <Table.Column id='type'>Type</Table.Column>
        <Table.Column id='date'>Date Modified</Table.Column>
      </Table.Header>
      <Table.Body items={tree.items}>
        {function renderItem(item) {
          return (
            <Table.Row id={item.key}>
              <Table.Cell>{item.value.title}</Table.Cell>
              <Table.Cell>{item.value.type}</Table.Cell>
              <Table.Cell>{item.value.date}</Table.Cell>
              {item.children && <Collection items={item.children}>{renderItem}</Collection>}
            </Table.Row>
          )
        }}
      </Table.Body>
    </Table>
  )
}
