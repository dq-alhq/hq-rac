import { useState } from 'react'

import { Command } from '@/components/ui/command'
import { Kbd } from '@/components/ui/kbd'

export default () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <span className='text-sm'>
        Press <Kbd>⌘/</Kbd> to Open
      </span>
      <Command.Dialog>
        <Command shortcut='/' isOpen={isOpen} onOpenChange={setIsOpen}>
          <Command.Item>Create new file...</Command.Item>
          <Command.Item>Create new folder...</Command.Item>
          <Command.Item>Assign to...</Command.Item>
          <Command.Item>Assign to me</Command.Item>
          <Command.Item>Change status...</Command.Item>
          <Command.Item>Change priority...</Command.Item>
          <Command.Item>Add label...</Command.Item>
          <Command.Item>Remove label...</Command.Item>
        </Command>
      </Command.Dialog>
    </>
  )
}
