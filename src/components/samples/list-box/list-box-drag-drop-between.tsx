'use client'

import { isTextDropItem, useDragAndDrop } from 'react-aria-components/useDragAndDrop'
import { type ListData, useListData } from 'react-aria-components/useListData'

import { ListBox } from '@/components/ui/list-box'

const tickets = [
  {
    title: 'UI Button Alignment Issue',
    id: '#101',
    status: 'Open',
  },
  {
    title: 'Login Page Redesign',
    id: '#102',
    status: 'Open',
  },
  {
    title: 'Database Connection Error',
    id: '#103',
    status: 'In Progress',
  },
  {
    title: 'Feature: Dark Mode',
    id: '#104',
    status: 'Open',
  },
  {
    title: 'Missing User Profile Pictures',
    id: '#105',
    status: 'Open',
  },
  {
    title: 'Performance Optimization',
    id: '#106',
    status: 'Closed',
  },
  {
    title: 'Broken Link on Homepage',
    id: '#107',
    status: 'Open',
  },
  {
    title: 'Feature: Export to PDF',
    id: '#108',
    status: 'Open',
  },
  {
    title: 'Mobile Responsiveness Issue',
    id: '#109',
    status: 'Open',
  },
  {
    title: 'Feature: Two-Factor Authentication',
    id: '#110',
    status: 'In Progress',
  },
]

export default () => {
  const list = useListData({
    initialItems: tickets,
  })

  return (
    <div className='relative box-border grid w-full grid-cols-3 gap-4 overflow-auto'>
      <Column list={list} status='Open' />
      <Column list={list} status='In Progress' />
      <Column list={list} status='Closed' />
    </div>
  )
}

interface ColumnProps {
  list: ListData<(typeof tickets)[0]>
  status: string
}

function Column({ list, status }: ColumnProps) {
  const items = list.items.filter((t) => t.status === status)

  const { dragAndDropHooks } = useDragAndDrop({
    // Provide drag data in a custom format as well as plain text.
    getItems(_keys, items: typeof tickets) {
      return items.map((item) => ({
        'issue-id': item.id,
        'text/plain': item.title,
      }))
    },

    // Accept drops with the custom format.
    acceptedDragTypes: ['issue-id'],

    // Ensure items are always moved rather than copied.
    getDropOperation: () => 'move',

    // Handle drops between items from other lists.
    async onInsert(e) {
      const ids = await Promise.all(e.items.filter(isTextDropItem).map((item) => item.getText('issue-id')))
      for (const id of ids) {
        list.update(id, { ...list.getItem(id)!, status })
      }
      if (e.target.dropPosition === 'before') {
        list.moveBefore(e.target.key, ids)
      } else if (e.target.dropPosition === 'after') {
        list.moveAfter(e.target.key, ids)
      }
    },

    // Handle drops on the collection when empty.
    async onRootDrop(e) {
      const ids = await Promise.all(e.items.filter(isTextDropItem).map((item) => item.getText('issue-id')))
      for (const id of ids) {
        list.update(id, { ...list.getItem(id)!, status })
      }
    },

    // Handle reordering items within the same list.
    onReorder(e) {
      if (e.target.dropPosition === 'before') {
        list.moveBefore(e.target.key, e.keys)
      } else if (e.target.dropPosition === 'after') {
        list.moveAfter(e.target.key, e.keys)
      }
    },
  })

  return (
    <section className='flex snap-center flex-col gap-2'>
      <header>
        <h3 className='my-0 font-semibold'>{status}</h3>
        <span className='text-sm text-muted-foreground'>
          {items.length} {items.length === 1 ? 'task' : 'tasks'}
        </span>
      </header>
      <ListBox
        aria-label={status}
        className='h-80 gap-2 rounded-xl border'
        dragAndDropHooks={dragAndDropHooks}
        items={items}
        renderEmptyState={() => 'No tasks.'}
        selectionMode='multiple'
      >
        {(item) => <ListBox.Item>{item.title}</ListBox.Item>}
      </ListBox>
    </section>
  )
}
