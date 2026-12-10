import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'

export default () => {
  return (
    <div className='flex flex-wrap gap-2'>
      <Button variant='outline' onPress={() => toast('Default Toast')}>
        Default (4s)
      </Button>
      <Button variant='outline' onPress={() => toast('Dismiss after 2s', { timeout: 2000 })}>
        2s
      </Button>
      <Button variant='outline' onPress={() => toast('Infinite Toast', { timeout: 0 })}>
        Infinite
      </Button>
    </div>
  )
}
