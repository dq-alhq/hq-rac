import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default () => {
  return (
    <div className='flex flex-wrap gap-2'>
      <Button variant='outline' onPress={() => toast('Default Toast')}>
        Default
      </Button>
      <Button
        variant='success'
        onPress={() =>
          toast.success('Success Toast', {
            description: 'This is a success toast message.',
          })
        }
      >
        Success
      </Button>
      <Button
        variant='destructive'
        onPress={() =>
          toast.error('Error Toast', {
            description: 'This is an error toast message.',
          })
        }
      >
        Error
      </Button>
      <Button
        variant='warning'
        onPress={() =>
          toast.warning('Warning Toast', {
            description: 'This is a warning toast message.',
          })
        }
      >
        Warning
      </Button>
      <Button
        variant='info'
        onPress={() =>
          toast.info('Info Toast', {
            description: 'This is an info toast message.',
          })
        }
      >
        Info
      </Button>
    </div>
  )
}
