import { Autocomplete } from '@/components/ui/autocomplete'
import { ListBox } from '@/components/ui/list-box'
import { SearchField } from '@/components/ui/search-field'

export default () => {
  return (
    <Autocomplete>
      <SearchField
        className='*:data-[slot=field-group]:rounded-b-none'
        aria-label='Search tags'
        placeholder='Search tags'
      />
      <ListBox
        aria-label='Tags'
        className='rounded-t-none border-t-0'
        selectionMode='multiple'
        renderEmptyState={() => 'No results.'}
      >
        <ListBox.Item>News</ListBox.Item>
        <ListBox.Item>Travel</ListBox.Item>
        <ListBox.Item>Shopping</ListBox.Item>
        <ListBox.Item>Business</ListBox.Item>
        <ListBox.Item>Entertainment</ListBox.Item>
        <ListBox.Item>Food</ListBox.Item>
        <ListBox.Item>Technology</ListBox.Item>
        <ListBox.Item>Health</ListBox.Item>
        <ListBox.Item>Science</ListBox.Item>
      </ListBox>
    </Autocomplete>
  )
}
