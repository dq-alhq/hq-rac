import { useState } from 'react'
import { Collection, useAsyncList } from 'react-aria-components'

import { Button } from '@/components/ui/button'
import { Command } from '@/components/ui/command'
import { MenuLoadMoreItem } from '@/components/ui/menu'
export default () => {
  const [isOpen, setIsOpen] = useState(false)

  const list = useAsyncList<{ name: string }>({
    async load({ signal, filterText }) {
      const res = await fetch(`https://swapi.py4e.com/api/people/?search=${filterText}`, { signal })

      const json = await res.json()
      return {
        items: json.results,
      }
    },
  })

  return (
    <Command.Dialog>
      <Button onPress={() => setIsOpen(true)}>Open Command Palette</Button>
      <Command
        inputValue={list.filterText}
        onInputChange={list.setFilterText}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        isPending={list.isLoading}
      >
        <Collection items={list.items}>{(item) => <Command.Item>{item.name}</Command.Item>}</Collection>
        <MenuLoadMoreItem />
      </Command>
    </Command.Dialog>
  )
}
