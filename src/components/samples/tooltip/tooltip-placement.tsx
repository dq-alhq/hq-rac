'use client'

import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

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
          <Tooltip key={index}>
            <Button size='icon-sm' />
            <Tooltip.Content aria-label={`${placement} popover`} placement={placement}>
              {placement}
            </Tooltip.Content>
          </Tooltip>
        ) : (
          <div key={index} />
        ),
      )}
    </div>
  )
}
