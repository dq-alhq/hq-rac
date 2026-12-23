'use client'

import { cn } from 'cn'
import { useEffect } from 'react'
import { DialogTrigger, type DialogTriggerProps, type MenuProps } from 'react-aria-components'
import { type AutocompleteProps as AriaAutocompleteProps } from 'react-aria-components/Autocomplete'

import { DialogContent } from './dialog'
import { MenuContent, MenuItem, MenuSection } from './menu'

const CommandDialog = (props: DialogTriggerProps) => <DialogTrigger data-slot='command-trigger' {...props} />

export interface CommandProps<T> extends MenuProps<T>, Omit<AriaAutocompleteProps, 'children'> {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  shortcut?: string
  isPending?: boolean
}

function Command<T>(props: CommandProps<T>) {
  const { isOpen, onOpenChange, shortcut } = props

  useEffect(() => {
    const isMacUA = /mac(os|intosh)/i.test(navigator.userAgent)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === (shortcut || 'j') && (isMacUA ? e.metaKey : e.ctrlKey)) {
        e.preventDefault()
        if (isOpen) {
          onOpenChange?.(false)
        } else {
          onOpenChange?.(true)
        }
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onOpenChange?.(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onOpenChange, shortcut, isOpen])

  return (
    <DialogContent
      isDismissable
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      className={cn('gap-1 p-0', props?.className)}
      data-slot='popover'
      showCloseButton={false}
    >
      <MenuContent isSearchable {...props} className='max-h-[50vh]' renderEmptyState={() => 'No results found.'} />
    </DialogContent>
  )
}

const CommandItem = MenuItem
const CommandSection = MenuSection

Command.Dialog = CommandDialog
Command.Item = CommandItem
Command.Section = CommandSection

export { CommandDialog, Command, CommandItem, CommandSection }
