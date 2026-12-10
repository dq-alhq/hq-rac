import { useAsyncList } from 'react-aria-components/useAsyncList'

import { Autocomplete } from '@/components/ui/autocomplete'
import { ListBox, ListBoxItem } from '@/components/ui/list-box'
import { SearchField } from '@/components/ui/search-field'

export default () => {
  const list = useAsyncList<{ name: string }>({
    async load({ signal, filterText }) {
      const res = await fetch(`https://swapi.py4e.com/api/people/?search=${filterText}`, { signal })

      const json = await res.json()
      return {
        items: json.results,
      }
    },
  })

  return (
    <Autocomplete inputValue={list.filterText} onInputChange={list.setFilterText}>
      <SearchField
        className='*:data-[slot=field-group]:rounded-b-none'
        isPending={list.isLoading}
        label='Search Star Wars Characters'
        placeholder='Search'
      />
      <ListBox
        className='rounded-t-none border-t-0'
        items={list.items}
        selectionMode='multiple'
        renderEmptyState={() => 'No results found.'}
      >
        {(item) => <ListBoxItem id={item.name}>{item.name}</ListBoxItem>}
      </ListBox>
    </Autocomplete>
  )
}
