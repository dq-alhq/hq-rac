import { IconLoader2 } from '@tabler/icons-react'
import { Collection } from 'react-aria-components/Collection'
import { useAsyncList } from 'react-aria-components/useAsyncList'

import { ListBox } from '@/components/ui/list-box'

interface Character {
  name: string
}

export default () => {
  const list = useAsyncList<Character>({
    async load({ signal, cursor }) {
      const res = await fetch(cursor || `https://pokeapi.co/api/v2/pokemon`, { signal })
      const json = await res.json()

      return {
        items: json.results,
        cursor: json.next,
      }
    },
  })

  return (
    <ListBox
      aria-label='Pick a Pokemon'
      className='h-150'
      selectionMode='single'
      renderEmptyState={() => <IconLoader2 className='animate-spin' aria-label='Loading...' />}
    >
      <Collection items={list.items}>{(item) => <ListBox.Item id={item.name}>{item.name}</ListBox.Item>}</Collection>
      <ListBox.LoadMore onLoadMore={list.loadMore} isLoading={list.loadingState === 'loadingMore'}>
        <IconLoader2 /> Load more...
      </ListBox.LoadMore>
    </ListBox>
  )
}
