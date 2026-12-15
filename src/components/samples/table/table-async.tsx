import { IconLoader2 } from '@tabler/icons-react'
import { Collection } from 'react-aria-components/Collection'
import { useAsyncList } from 'react-aria-components/useAsyncList'

import { Table } from '@/components/ui/table'

interface Character {
  name: string
  height: number
  mass: number
  birth_year: number
}

export default () => {
  const list = useAsyncList<Character>({
    async load({ signal, cursor }) {
      if (cursor) {
        cursor = cursor.replace(/^http:\/\//i, 'https://')
      }

      const res = await fetch(cursor || 'https://swapi.py4e.com/api/people/?search=', { signal })
      const json = await res.json()

      return {
        items: json.results,
        cursor: json.next,
      }
    },
  })

  return (
    <Table aria-label='Star Wars characters'>
      <Table.Header>
        <Table.Column id='name' isRowHeader>
          Name
        </Table.Column>
        <Table.Column id='height'>Height</Table.Column>
        <Table.Column id='mass'>Mass</Table.Column>
        <Table.Column id='birth_year'>Birth Year</Table.Column>
      </Table.Header>
      <Table.Body renderEmptyState={() => 'No Items!'}>
        <Collection items={list.items}>
          {(item) => (
            <Table.Row id={item.name}>
              <Table.Cell>{item.name}</Table.Cell>
              <Table.Cell>{item.height}</Table.Cell>
              <Table.Cell>{item.mass}</Table.Cell>
              <Table.Cell>{item.birth_year}</Table.Cell>
            </Table.Row>
          )}
        </Collection>
        <Table.LoadMore onLoadMore={list.loadMore} isLoading={list.loadingState === 'loadingMore'}>
          <IconLoader2 className='animate-spin' /> Loading...
        </Table.LoadMore>
      </Table.Body>
    </Table>
  )
}
