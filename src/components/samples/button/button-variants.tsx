import { IconBrandAdobe } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'

export default () => {
  return (
    <div className='flex flex-wrap gap-2'>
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
    </div>
  )
}
