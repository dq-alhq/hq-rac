import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Command } from '@/components/ui/command'
import { Kbd } from '@/components/ui/kbd'

export default () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Command.Dialog>
      <Button onPress={() => setIsOpen(true)}>
        Open Command Palette
        <Kbd>⌘J</Kbd>
      </Button>
      <Command isOpen={isOpen} onOpenChange={setIsOpen}>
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
  )
}
