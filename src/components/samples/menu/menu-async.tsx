import { IconLoader2 } from '@tabler/icons-react'
import { Collection } from 'react-aria-components/Collection'
import { useAsyncList } from 'react-aria-components/useAsyncList'

import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

interface Character {
  name: string
  birth_year: string
}

export default () => {
  const list = useAsyncList<Character>({
    async load({ signal, cursor }) {
      if (cursor) cursor = cursor.replace(/^http:\/\//i, 'https://')
      const res = await fetch(cursor || 'https://swapi.py4e.com/api/people/', { signal })
      const json = await res.json()
      return { items: json.results, cursor: json.next }
    },
  })

  return (
    <Menu>
      <Button>Select Character</Button>
      <Menu.Content
        isPending={list.loadingState === 'loadingMore' || list.loadingState === 'loading'}
        isSearchable
        aria-label='Characters'
        renderEmptyState={() => (list.loadingState === 'loading' ? 'Loading…' : 'No characters found')}
      >
        <Collection items={list.items}>{(item) => <Menu.Item id={item.name}>{item.name}</Menu.Item>}</Collection>
        <Menu.LoadMore onLoadMore={list.loadMore} isLoading={list.loadingState === 'loadingMore'}>
          <IconLoader2 className='animate-spin' /> Loading more…
        </Menu.LoadMore>
      </Menu.Content>
    </Menu>
  )
}
