import { IconDots } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        <IconDots />
      </Button>
      <Menu.Content isSearchable>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
        <Menu.SubMenu>
          <Menu.Item>Share</Menu.Item>
          <Menu.Content>
            <Menu.Item>Email</Menu.Item>
            <Menu.Item>SMS</Menu.Item>
            <Menu.Item>Instagram</Menu.Item>
          </Menu.Content>
        </Menu.SubMenu>
        <Menu.Separator />
        <Menu.Section selectionMode='multiple' defaultSelectedKeys={['files']} title='Show'>
          <Menu.Item id='files'>Show files</Menu.Item>
          <Menu.Item id='folders'>Show folders</Menu.Item>
        </Menu.Section>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
