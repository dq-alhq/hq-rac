import { IconAlignCenter, IconAlignJustified, IconAlignLeft, IconAlignRight, IconDots } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Menu, type Selection } from '@/components/ui/menu'

export default () => {
  const [selected, setSelected] = useState<Selection>(new Set(['left']))

  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        <IconDots />
      </Button>
      <Menu.Content selectionMode='single' onSelectionChange={setSelected} selectedKeys={selected}>
        <Menu.Item id='left'>
          <IconAlignLeft />
          Align Left
        </Menu.Item>
        <Menu.Item id='center'>
          <IconAlignCenter />
          Align Center
        </Menu.Item>
        <Menu.Item id='right'>
          <IconAlignRight />
          Align Right
        </Menu.Item>
        <Menu.Item id='justify'>
          <IconAlignJustified />
          Align Justify
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
