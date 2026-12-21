import { Button } from 'react-aria-components'

import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu trigger='contextMenu'>
      <Button aria-label='Actions' className='grid h-48 w-72 place-items-center rounded-lg border p-4'>
        Context Menu Here
      </Button>
      <Menu.Content>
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
        <Menu.Item variant='destructive' onAction={() => alert('delete')}>
          Delete…
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
