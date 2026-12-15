'use client'

import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'

const placements = [
  '',
  'top start',
  'top',
  'top end',
  '',
  'start top',
  '',
  '',
  '',
  'end top',
  'start',
  '',
  '',
  '',
  'end',
  'start bottom',
  '',
  '',
  '',
  'end bottom',
  '',
  'bottom start',
  'bottom',
  'bottom end',
] as const

export default () => {
  return (
    <div className='grid size-fit grid-cols-5 gap-0.5'>
      {placements.map((placement, index) =>
        placement ? (
          <Popover key={index}>
            <Button size='icon-sm' />
            <Popover.Content showArrow aria-label={`${placement} popover`} placement={placement}>
              <Popover.Header>
                <Popover.Title>{placement}</Popover.Title>
                <Popover.Description>This is a {placement} popover.</Popover.Description>
              </Popover.Header>
            </Popover.Content>
          </Popover>
        ) : (
          <div key={index} />
        ),
      )}
    </div>
  )
}
