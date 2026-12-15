import { IconLoader2 } from '@tabler/icons-react'

import { Badge } from '@/components/ui/badge'

export default function BadgeWithSpinner() {
  return (
    <div className='flex flex-wrap gap-2'>
      <Badge variant='destructive'>
        <IconLoader2 className='animate-spin' />
        Deleting
      </Badge>
      <Badge variant='secondary'>
        Generating
        <IconLoader2 className='animate-spin' />
      </Badge>
    </div>
  )
}
