import { IconChevronDown } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Collapsible } from '@/components/ui/collapsible'

export default () => {
  return (
    <Card className='mx-auto w-full max-w-sm'>
      <Card.Content>
        <Collapsible isDisabled className='rounded-md data-open:bg-muted'>
          <Button slot='trigger' variant='ghost' className='w-full'>
            Product details
            <IconChevronDown className='ml-auto group-data-panel-open/button:rotate-180' />
          </Button>
          <Collapsible.Content>
            <div className='flex flex-col items-start gap-2 p-2.5 pt-0 text-sm'>
              <div>This panel can be expanded or collapsed to reveal additional content.</div>
              <Button size='xs'>Learn More</Button>
            </div>
          </Collapsible.Content>
        </Collapsible>
      </Card.Content>
    </Card>
  )
}
