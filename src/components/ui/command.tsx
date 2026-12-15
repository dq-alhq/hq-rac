'use client'

import { useEffect } from 'react'
import { type AutocompleteProps as AriaAutocompleteProps } from 'react-aria-components/Autocomplete'
import { type MenuProps as AriaMenuProps } from 'react-aria-components/Menu'

import { Autocomplete } from './autocomplete'
import { DialogContent } from './dialog'
import { MenuContent } from './menu'
import { SearchField } from './search-field'

export interface CommandProps<T> extends Omit<AriaAutocompleteProps, 'children'>, AriaMenuProps<T> {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  shortcut?: string
}

export function Command<T>(props: CommandProps<T>) {
  const { isOpen, onOpenChange, shortcut } = props

  useEffect(() => {
    const isMacUA = /mac(os|intosh)/i.test(navigator.userAgent)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === (shortcut || 'j') && (isMacUA ? e.metaKey : e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(true)
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onOpenChange(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onOpenChange, shortcut])

  return (
    <DialogContent isDismissable isOpen={isOpen} onOpenChange={onOpenChange} className='flex max-h-[inherit] flex-col'>
      <Autocomplete {...props}>
        <SearchField autoFocus aria-label='Search commands' placeholder='Search commands' className='m-2' />
        <MenuContent {...props} className='min-h-0 flex-1' renderEmptyState={() => 'No results found.'} />
      </Autocomplete>
    </DialogContent>
  )
}
