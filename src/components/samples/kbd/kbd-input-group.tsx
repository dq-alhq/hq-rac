import { TextField } from '@/components/ui/field'
import { Kbd } from '@/components/ui/kbd'

export default () => {
  return (
    <div className='flex w-full max-w-xs flex-col gap-6'>
      <TextField placeholder='Search...' suffix={<Kbd>⌘K</Kbd>} />
    </div>
  )
}
