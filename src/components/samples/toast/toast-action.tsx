import { IconArrowBackUp, IconTrash } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default () => {
  return (
    <div className='flex flex-wrap gap-2'>
      <Button
        variant='destructive'
        onPress={() => {
          let undone = false
          const warn = toast.warning('Delete items?', {
            description: 'This action cannot be undone.',
            actionLabel: (
              <>
                <IconArrowBackUp /> Undo
              </>
            ),
            onAction: () => {
              undone = true
              toast.dismiss(warn)
              toast.success('Items restored.')
            },
            onClose: () => {
              if (!undone) {
                toast.success('Items deleted successfully!')
              }
            },
          })
        }}
      >
        <IconTrash /> Delete
      </Button>
    </div>
  )
}
