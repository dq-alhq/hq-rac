'use client'

import { Collection } from 'react-aria-components'
import { useAsyncList } from 'react-stately'

import { Tree } from '@/components/ui/tree'

interface StarWarsCharacter {
  name: string
  height: number
  mass: number
  birth_year: number
}

interface Pokemon {
  name: string
}

export default function TreeInfiniteScrollDemo() {
  const starWarsList = useAsyncList<StarWarsCharacter>({
    async load({ signal, cursor }) {
      if (cursor) {
        cursor = cursor.replace(/^http:\/\//i, 'https://')
      }

      const res = await fetch(cursor || 'https://swapi.py4e.com/api/people/?search=', {
        signal,
      })
      const json = await res.json()

      return {
        items: json.results,
        cursor: json.next,
      }
    },
  })

  const pokemonList = useAsyncList<Pokemon>({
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
    <div className='max-h-56 overflow-y-auto'>
      <Tree aria-label='async loading tree' className='h-56 min-w-56 rounded-lg border p-2'>
        <Tree.Item id='pokemon' title='Pokemon'>
          <Collection items={pokemonList.items}>
            {(item: Pokemon) => <Tree.Item id={item.name} title={item.name} />}
          </Collection>
          <Tree.LoadMore isLoading={pokemonList.isLoading} onLoadMore={pokemonList.loadMore} />
        </Tree.Item>
        <Tree.Item id='starwars' title='Star Wars'>
          <Collection items={starWarsList.items}>
            {(item: StarWarsCharacter) => <Tree.Item id={item.name} title={item.name} />}
          </Collection>
          <Tree.LoadMore isLoading={starWarsList.isLoading} onLoadMore={starWarsList.loadMore} />
        </Tree.Item>
      </Tree>
    </div>
  )
}
