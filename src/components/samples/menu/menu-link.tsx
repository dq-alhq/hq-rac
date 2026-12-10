import { IconBrandAdobe, IconBrandReact, IconBrandTailwind } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        Links
      </Button>
      <Menu.Content isSearchable>
        <Menu.Item target='_blank' href='https://react-aria.adobe.com/'>
          <IconBrandAdobe />
          React Aria Components
        </Menu.Item>
        <Menu.Item target='_blank' href='https://tailwindcss.com/'>
          <IconBrandTailwind />
          Tailwindcss
        </Menu.Item>
        <Menu.Item target='_blank' href='https://reactjs.org/'>
          <IconBrandReact />
          React
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
