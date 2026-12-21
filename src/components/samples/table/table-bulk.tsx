'use client'

import { useState } from 'react'

import { Table, type Selection } from '@/components/ui/table'
const books = [
  {
    id: '1',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    publishedYear: 1960,
  },
  {
    id: '2',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    publishedYear: 1949,
  },
  {
    id: '3',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    publishedYear: 1925,
  },
  {
    id: '4',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    genre: 'Fiction',
    publishedYear: 1951,
  },
  {
    id: '5',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    publishedYear: 1813,
  },
  {
    id: '6',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    publishedYear: 1954,
  },
  {
    id: '7',
    title: "Harry Potter and the Sorcerer's Stone",
    author: 'J.K. Rowling',
    genre: 'Fantasy',
    publishedYear: 1997,
  },
]

export default function TableBulkDemo() {
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set())
  return (
    <div className='space-y-2'>
      <Table
        aria-label='Books'
        onSelectionChange={setSelectedKeys}
        selectedKeys={selectedKeys}
        selectionMode='multiple'
      >
        <Table.Header>
          <Table.Column className='w-0'>#</Table.Column>
          <Table.Column isRowHeader>Title</Table.Column>
          <Table.Column>Author</Table.Column>
          <Table.Column>Genre</Table.Column>
          <Table.Column>Published</Table.Column>
        </Table.Header>
        <Table.Body items={books}>
          {(item) => (
            <Table.Row>
              <Table.Cell>{item.id}</Table.Cell>
              <Table.Cell className='whitespace-nowrap'>{item.title}</Table.Cell>
              <Table.Cell className='whitespace-nowrap'>{item.author}</Table.Cell>
              <Table.Cell>{item.genre}</Table.Cell>
              <Table.Cell>{item.publishedYear}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
      <div className='flex justify-center pb-4 text-muted-foreground'>
        {Array.from(selectedKeys).length > 0 ? (
          <span className='flex items-center gap-2'>
            You have selected: <strong>{Array.from(selectedKeys).join(', ')}</strong>
          </span>
        ) : (
          'You have not selected anything.'
        )}
      </div>
    </div>
  )
}
