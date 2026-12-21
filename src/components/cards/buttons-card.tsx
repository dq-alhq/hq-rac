import { IconBrandAdobe } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'

import { Card } from '../ui/card'

export const ButtonsCard = () => {
  return (
    <Card>
      <Card.Content className='flex w-full flex-wrap justify-evenly gap-2'>
        <Button variant='primary'>
          <IconBrandAdobe />
          Primary
        </Button>
        <Button variant='secondary'>
          <IconBrandAdobe />
          Secondary
        </Button>
        <Button variant='destructive'>
          <IconBrandAdobe />
          Destructive
        </Button>
        <Button variant='success'>
          <IconBrandAdobe />
          Success
        </Button>
        <Button variant='warning'>
          <IconBrandAdobe />
          Warning
        </Button>
        <Button variant='info'>
          <IconBrandAdobe />
          Info
        </Button>
        <Button variant='outline'>
          <IconBrandAdobe />
          Outline
        </Button>
        <Button variant='ghost'>
          <IconBrandAdobe />
          Ghost
        </Button>
        <Button variant='link'>
          <IconBrandAdobe />
          Link
        </Button>
      </Card.Content>
    </Card>
  )
}
