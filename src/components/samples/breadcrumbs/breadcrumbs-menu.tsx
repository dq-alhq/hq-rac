import { IconAppWindow, IconChartBar, IconDots, IconLayoutSidebar, IconList, IconTable } from '@tabler/icons-react'

import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Breadcrumbs>
      <Breadcrumbs.Item href='#'>Home</Breadcrumbs.Item>
      <Breadcrumbs.Item>
        <Menu>
          <Button aria-label='Show hidden breadcrumbs' variant='ghost' size='icon-sm'>
            <IconDots />
          </Button>
          <Menu.Content>
            <Menu.Item href='/docs/components/layouts/sidebar'>
              <IconLayoutSidebar />
              Sidebar
            </Menu.Item>
            <Menu.Item href='/docs/components/overlays/dialog'>
              <IconAppWindow />
              Dialog
            </Menu.Item>
            <Menu.Item href='/docs/components/collections/menu'>
              <IconList />
              Menu
            </Menu.Item>
            <Menu.Item href='/docs/components/charts/setting-up'>
              <IconChartBar /> Charts
            </Menu.Item>
            <Menu.Item href='/docs/components/collections/table'>
              <IconTable />
              Table
            </Menu.Item>
          </Menu.Content>
        </Menu>
      </Breadcrumbs.Item>
      <Breadcrumbs.Item>Breadcrumbs</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}
