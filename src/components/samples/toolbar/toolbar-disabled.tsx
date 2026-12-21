import {
  IconAlignCenter,
  IconAlignJustified,
  IconAlignLeft,
  IconAlignRight,
  IconBold,
  IconClipboard,
  IconCopy,
  IconCut,
  IconItalic,
  IconUnderline,
} from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { Toggle, ToggleGroup } from '@/components/ui/toggle'
import { Toolbar } from '@/components/ui/toolbar'

export default () => {
  return (
    <Toolbar>
      <Toolbar.Group isDisabled>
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
      <ToggleGroup>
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
        <Select aria-label='Font' defaultValue='helvetica'>
          <Select.Item id='helvetica'>Helvetica</Select.Item>
          <Select.Item id='times'>Times</Select.Item>
          <Select.Item id='comic-sans'>Comic Sans</Select.Item>
        </Select>
      </Toolbar.Group>
    </Toolbar>
  )
}
