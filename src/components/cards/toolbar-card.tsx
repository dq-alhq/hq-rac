import { IconBold, IconItalic, IconStrikethrough, IconUnderline } from '@tabler/icons-react'

import { Card } from '../ui/card'
import { Select } from '../ui/select'
import { Toggle } from '../ui/toggle'
import { Toolbar } from '../ui/toolbar'

export const ToolbarCard = () => {
  return (
    <Card>
      <Card.Content>
        <Toolbar>
          <Toggle.Group>
            <Toggle>
              <IconBold />
            </Toggle>
            <Toggle>
              <IconItalic />
            </Toggle>
            <Toggle>
              <IconUnderline />
            </Toggle>
            <Toggle>
              <IconStrikethrough />
            </Toggle>
          </Toggle.Group>
          <Toolbar.Group>
            <Select aria-label='Font'>
              <Select.Item>Arial</Select.Item>
              <Select.Item>Helvetica</Select.Item>
              <Select.Item>Times New Roman</Select.Item>
              <Select.Item>Courier New</Select.Item>
            </Select>
          </Toolbar.Group>
        </Toolbar>
      </Card.Content>
    </Card>
  )
}
