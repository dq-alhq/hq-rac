import { IconLoader2 } from '@tabler/icons-react'
import { GridListLoadMoreItem, Text } from 'react-aria-components'
import { Collection } from 'react-aria-components/Collection'
import { useAsyncList } from 'react-aria-components/useAsyncList'

import { Description } from '@/components/ui/field'
import { GridList } from '@/components/ui/grid-list'

type Item = {
  id: string
  description?: string
  alt_description?: string
  urls: { regular: string }
  width: number
  height: number
  user: { name: string }
}

export default () => {
  const list = useAsyncList<Item, number | null>({
    async load({ signal, cursor, items }) {
      const page = cursor || 1
      const res = await fetch(
        `https://api.unsplash.com/topics/nature/photos?page=${page}&per_page=30&client_id=AJuU-FPh11hn7RuumUllp4ppT8kgiLS7LtOHp_sp4nc`,
        { signal },
      )
      let nextItems: Item[] = await res.json()
      // Filter duplicates which might be returned by the API.
      const existingKeys = new Set(items.map((i) => i.id))
      nextItems = nextItems.filter((i) => !existingKeys.has(i.id) && (i.description || i.alt_description))
      return { items: nextItems, cursor: nextItems.length ? page + 1 : null }
    },
  })

  return (
    <GridList
      aria-label='Nature photos'
      className='h-150 w-full'
      layout='grid'
      selectionMode='multiple'
      renderEmptyState={() => <IconLoader2 className='animate-spin' aria-label='Loading...' />}
    >
      <Collection items={list.items}>
        {(item) => (
          <GridList.Item textValue={item.description || item.alt_description}>
            <img
              src={item.urls.regular}
              alt={item.description || item.alt_description}
              width={item.width}
              height={item.height}
            />
            <Text>{item.description || item.alt_description}</Text>
            <Description>By {item.user.name}</Description>
          </GridList.Item>
        )}
      </Collection>
      <GridListLoadMoreItem onLoadMore={list.loadMore} isLoading={list.loadingState === 'loadingMore'} />
    </GridList>
  )
}
