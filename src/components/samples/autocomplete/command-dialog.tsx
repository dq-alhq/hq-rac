import { useState } from 'react'
import { DialogTrigger } from 'react-aria-components/Dialog'

import { Button } from '@/components/ui/button'
import { Command } from '@/components/ui/command'
import { Kbd } from '@/components/ui/kbd'
import { MenuItem } from '@/components/ui/menu'

export default () => {
  let [isOpen, setOpen] = useState(false)
  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={setOpen}>
      <Button>
        Open Command Palette
        <Kbd.Group>
          <Kbd>cmd</Kbd>
          <Kbd>J</Kbd>
        </Kbd.Group>
      </Button>
      <Command shortcut='j' isOpen={isOpen} onOpenChange={setOpen}>
        <MenuItem>Create new file...</MenuItem>
        <MenuItem>Create new folder...</MenuItem>
        <MenuItem>Assign to...</MenuItem>
        <MenuItem>Assign to me</MenuItem>
        <MenuItem>Change status...</MenuItem>
        <MenuItem>Change priority...</MenuItem>
        <MenuItem>Add label...</MenuItem>
        <MenuItem>Remove label...</MenuItem>
      </Command>
    </DialogTrigger>
  )
}
