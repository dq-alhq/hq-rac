import { IconSettings } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'

export default () => {
  return (
    <Popover>
      <Button aria-label='Settings' variant='secondary' size='icon'>
        <IconSettings />
      </Button>
      <Popover.Content className='flex flex-col gap-2 p-4' showArrow>
        <Switch defaultSelected>Wi-Fi</Switch>
        <Switch defaultSelected>Bluetooth</Switch>
        <Switch>Mute</Switch>
      </Popover.Content>
    </Popover>
  )
}
