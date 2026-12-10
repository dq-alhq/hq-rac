import { IconDots, IconDuplicate, IconEdit, IconFolderOpen, IconTrash } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        <IconDots />
      </Button>
      <Menu.Content>
        <Menu.Item onAction={() => alert('open')} shortcut='⌘O'>
          <IconFolderOpen />
          Open
        </Menu.Item>
        <Menu.Item onAction={() => alert('rename')} shortcut='F2'>
          <IconEdit />
          Rename
        </Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')} shortcut='⌘D'>
          <IconDuplicate />
          Duplicate
        </Menu.Item>
        <Menu.Item onAction={() => alert('delete')} shortcut='⌫'>
          <IconTrash />
          Delete
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
