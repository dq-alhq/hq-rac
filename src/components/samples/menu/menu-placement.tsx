'use client'

import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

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
          <Menu key={index} aria-label={`${placement} Menu`} placement={placement}>
            <Button size='icon-sm' />
            <Menu.Content>
              <Menu.Header>{placement}</Menu.Header>
              <Menu.Item>Rename…</Menu.Item>
              <Menu.Item>Duplicate</Menu.Item>
              <Menu.Item>Delete…</Menu.Item>
            </Menu.Content>
          </Menu>
        ) : (
          <div key={index} />
        ),
      )}
    </div>
  )
}
