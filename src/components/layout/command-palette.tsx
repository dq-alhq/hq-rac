import { IconSearch } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'

import menu from '@/components-search.json'
import { Button } from '@/components/ui/button'
import { Command } from '@/components/ui/command'

import { ComponentIcon } from '../icons'

const docs = menu.map((doc) => ({
  label: doc.section,
  items: doc.children?.map((item) => ({
    label: item.title,
    value: item.slug,
  })),
}))
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  return (
    <Command.Dialog>
      <Button onPress={() => setOpen(true)} size={'icon'} variant='outline'>
        <IconSearch />
      </Button>
      <Command shortcut='k' items={docs} isOpen={open} onOpenChange={setOpen}>
        {(doc) => (
          <Command.Section items={doc.items} title={doc.label}>
            {(item) => (
              <Command.Item
                onAction={() => setOpen(false)}
                render={(domProps) =>
                  item.value.startsWith('/') ? (
                    <a href={`${item.value}`} rel='noopener' {...(domProps as any)} />
                  ) : (
                    <Link to='/docs/$' params={{ _splat: item.value }} {...(domProps as any)} />
                  )
                }
                textValue={`${item.value} ${item.label}`}
              >
                <ComponentIcon name={item.value.split('/').pop() as any} />
                {item.label}
              </Command.Item>
            )}
          </Command.Section>
        )}
      </Command>
    </Command.Dialog>
  )
}
