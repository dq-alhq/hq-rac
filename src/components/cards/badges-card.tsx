import { IconBrandReact } from '@tabler/icons-react'

import { Badge } from '@/components/ui/badge'

import { Card } from '../ui/card'

export const BadgesCard = () => {
  return (
    <Card>
      <Card.Content className='flex w-full flex-wrap justify-evenly gap-2'>
        <Badge variant='primary'>
          <IconBrandReact />
          Primary
        </Badge>
        <Badge variant='secondary'>
          <IconBrandReact />
          Secondary
        </Badge>
        <Badge variant='destructive'>
          <IconBrandReact />
          Destructive
        </Badge>
        <Badge variant='success'>
          <IconBrandReact />
          Success
        </Badge>
        <Badge variant='warning'>
          <IconBrandReact />
          Warning
        </Badge>
        <Badge variant='info'>
          <IconBrandReact />
          Info
        </Badge>
        <Badge variant='outline'>
          <IconBrandReact />
          Outline
        </Badge>
        <Badge variant='ghost'>
          <IconBrandReact />
          Ghost
        </Badge>
        <Badge variant='link'>
          <IconBrandReact />
          Link
        </Badge>
      </Card.Content>
    </Card>
  )
}
