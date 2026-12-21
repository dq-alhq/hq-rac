import { IconBold, IconDots, IconItalic, IconStrikethrough, IconUnderline } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Menu, type Selection } from '@/components/ui/menu'

export default () => {
  const [selected, setSelected] = useState<Selection>(new Set([]))
  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        <IconDots />
      </Button>
      <Menu.Content selectionMode='multiple' selectedKeys={selected} onSelectionChange={setSelected}>
        <Menu.Item id='bold'>
          <IconBold />
          Bold
        </Menu.Item>
        <Menu.Item id='italic'>
          <IconItalic />
          Italic
        </Menu.Item>
        <Menu.Item id='underline'>
          <IconUnderline />
          Underline
        </Menu.Item>
        <Menu.Item id='strikethrough'>
          <IconStrikethrough />
          Strikethrough
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
