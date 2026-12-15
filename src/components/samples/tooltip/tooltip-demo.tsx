import { IconSettings } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

export default () => {
  return (
    <Tooltip>
      <Button aria-label='Settings' variant='secondary' size='icon'>
        <IconSettings />
      </Button>
      <Tooltip.Content>
        Hello, I am a tooltip. You can put any content you want here, including buttons, switches, and other interactive
        elements.
      </Tooltip.Content>
    </Tooltip>
  )
}
