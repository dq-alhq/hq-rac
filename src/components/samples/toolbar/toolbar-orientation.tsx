import {
  IconAlignCenter,
  IconAlignJustified,
  IconAlignLeft,
  IconAlignRight,
  IconBold,
  IconClipboard,
  IconCopy,
  IconCut,
  IconDots,
  IconDotsVertical,
  IconItalic,
  IconUnderline,
} from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { type Key, Toggle, ToggleGroup } from '@/components/ui/toggle'
import { Toolbar } from '@/components/ui/toolbar'

export default () => {
  const [orientation, setOrientation] = useState(new Set<Key>(['horizontal']))
  return (
    <div className='space-y-4'>
      <Toolbar orientation={orientation.values().next().value as 'horizontal' | 'vertical'}>
        <Toolbar.Group>
          <Toggle aria-label='Bold'>
            <IconBold />
          </Toggle>
          <Toggle aria-label='Italic'>
            <IconItalic />
          </Toggle>
          <Toggle aria-label='Underline'>
            <IconUnderline />
          </Toggle>
        </Toolbar.Group>
        <Toolbar.Separator />
        <ToggleGroup selectionMode='single'>
          <Toggle aria-label='Align Left'>
            <IconAlignLeft />
          </Toggle>
          <Toggle aria-label='Align Center'>
            <IconAlignCenter />
          </Toggle>
          <Toggle aria-label='Align Right'>
            <IconAlignRight />
          </Toggle>
          <Toggle aria-label='Align Justify'>
            <IconAlignJustified />
          </Toggle>
        </ToggleGroup>
        <Toolbar.Separator />
        <Toolbar.Group aria-label='Text formatting'>
          <Button aria-label='Copy' variant='outline'>
            <IconCopy />
          </Button>
          <Button aria-label='Cut' variant='outline'>
            <IconCut />
          </Button>
          <Button aria-label='Paste' variant='outline'>
            <IconClipboard />
          </Button>
        </Toolbar.Group>
        <ToggleGroup aria-label='Orientation' selectedKeys={orientation} onSelectionChange={setOrientation}>
          <Toggle id='vertical'>
            <IconDotsVertical />
          </Toggle>
          <Toggle id='horizontal'>
            <IconDots />
          </Toggle>
        </ToggleGroup>
      </Toolbar>
      <p>Orientation: {orientation}</p>
    </div>
  )
}
