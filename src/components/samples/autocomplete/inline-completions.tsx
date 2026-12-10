import { useState, useRef } from 'react'
import { flushSync } from 'react-dom'
import getCaretRect from 'textarea-caret'

import { Autocomplete } from '@/components/ui/autocomplete'
import { MenuContent, MenuItem } from '@/components/ui/menu'
import { Popover } from '@/components/ui/popover'
import { TextAreaField } from '@/components/ui/text-field'

const usernames = [
  'alexmiller',
  'sarahjones',
  'davidkim',
  'emmawatson',
  'oliverliu',
  'ellagreen',
  'lucasbrown',
  'amandarivera',
  'masonlee',
  'nataliasmith',
  'benjamintaylor',
  'zoewilson',
  'henrywalker',
  'madelineyoung',
  'noahscott',
  'lucygonzalez',
  'jacobmartin',
  'averymoore',
  'loganmurphy',
  'miahernandez',
  'danieladair',
  'sofiacox',
  'jackharris',
  'chloebaker',
  'liamrodriguez',
]

export default () => {
  let [inputValue, setInputValue] = useState('')
  let [anchorIndex, setAnchorIndex] = useState(-1)
  let [filterValue, setFilterValue] = useState('')
  let inputRef = useRef<HTMLTextAreaElement>(null)

  let updateFilter = () => {
    let { selectionStart, selectionEnd, value } = inputRef.current!
    if (selectionStart === selectionEnd && document.activeElement === inputRef.current!) {
      // The current filter value is the substring between
      // the anchor character '@' and the caret position.
      let index = value.lastIndexOf('@', selectionStart)
      if (index >= 0) {
        let slice = value.slice(index + 1, selectionStart)
        // Spaces are not allowed in the filter value.
        if (!slice.includes(' ')) {
          setAnchorIndex(index)
          setFilterValue(slice)
          return
        }
      }
    }

    // Reset the anchor index, but not the filter value so
    // that the menu does not flicker during the close animation.
    setAnchorIndex(-1)
  }

  return (
    <Autocomplete inputValue={filterValue}>
      <TextAreaField
        label='Comment'
        placeholder='Type @ for autocomplete'
        style={{ width: '100%' }}
        value={inputValue}
        onChange={(value) => {
          setInputValue(value)
          updateFilter()
        }}
        onSelect={updateFilter}
        onBlur={updateFilter}
        inputRef={inputRef}
      />
      <Popover
        triggerRef={inputRef}
        // Open the popover when there is an active anchor character.
        isOpen={anchorIndex >= 0}
        isNonModal
        placement='bottom start'
        trigger='MenuTrigger'
        // Calculate the position of the popover relative to the anchor character.
        getTargetRect={(target) => {
          let { top, left } = getCaretRect(inputRef.current!, anchorIndex!)
          let { top: targetTop, left: targetLeft } = target.getBoundingClientRect()
          return new DOMRect(targetLeft + left, targetTop + top, 1, 16)
        }}
      >
        <MenuContent
          items={usernames}
          renderEmptyState={() => 'No results found.'}
          onAction={(value) => {
            // Insert the completion at the anchor index and update the caret position.
            let prefix = inputValue.slice(0, anchorIndex!) + '@' + value + ' '
            let suffix = inputValue.slice(inputRef.current!.selectionEnd!)
            flushSync(() => setInputValue(prefix + suffix))
            inputRef.current!.setSelectionRange(prefix.length, prefix.length)
            updateFilter()
          }}
        >
          {(item) => <MenuItem id={item}>{item}</MenuItem>}
        </MenuContent>
      </Popover>
    </Autocomplete>
  )
}
