'use client'

import { IconMaximize, IconMinimize } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Collapsible } from '@/components/ui/collapsible'
import { FieldGroup } from '@/components/ui/field'
import { NumberField } from '@/components/ui/number-field'

export default () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card className='mx-auto w-full max-w-xs' size='sm'>
      <Card.Header>
        <Card.Title>Radius</Card.Title>
        <Card.Description>Set the corner radius of the element.</Card.Description>
      </Card.Header>
      <Card.Content>
        <Collapsible isExpanded={isOpen} onExpandedChange={setIsOpen} className='flex items-start gap-2'>
          <FieldGroup className='grid w-full grid-cols-2 gap-2'>
            <NumberField aria-label='Radius X' id='radius-x' placeholder='0' defaultValue={0} />
            <NumberField aria-label='Radius Y' id='radius-y' placeholder='0' defaultValue={0} />
            <Collapsible.Content className='col-span-full grid grid-cols-2 gap-2'>
              <NumberField aria-label='Radius X' id='radius-x' placeholder='0' defaultValue={0} />
              <NumberField aria-label='Radius Y' id='radius-y' placeholder='0' defaultValue={0} />
            </Collapsible.Content>
          </FieldGroup>
          <Button slot='trigger' variant='outline' size='icon'>
            {isOpen ? <IconMinimize /> : <IconMaximize />}
          </Button>
        </Collapsible>
      </Card.Content>
    </Card>
  )
}
