import { IconBold, IconItalic, IconUnderline } from '@tabler/icons-react'
import { useState } from 'react'

import { type Key, Toggle, ToggleGroup } from '@/components/ui/toggle'

export default () => {
  const [selectedKey, setSelectedKey] = useState(new Set<Key>(['left']))

  return (
    <div className='space-y-4'>
      <ToggleGroup
        selectedKeys={selectedKey}
        onSelectionChange={setSelectedKey}
        selectionMode='multiple'
        aria-label='Text style'
      >
        <Toggle id='bold'>
          <IconBold />
        </Toggle>
        <Toggle id='italic'>
          <IconItalic />
        </Toggle>
        <Toggle id='underline'>
          <IconUnderline />
        </Toggle>
      </ToggleGroup>
      <p>Selected: {Array.from(selectedKey).join(', ')}</p>
    </div>
  )
}
