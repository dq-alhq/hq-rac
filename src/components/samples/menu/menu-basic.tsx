import { IconDots } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        <IconDots />
      </Button>
      <Menu.Content>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
