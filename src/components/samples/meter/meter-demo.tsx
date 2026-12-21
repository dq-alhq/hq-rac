import { Meter } from '@/components/ui/meter'

export default () => {
  return (
    <div className='w-full space-y-2'>
      <Meter value={35} label='Capacity' />
      <Meter value={75} label='Volume' />
      <Meter value={95} label='Usage' />
    </div>
  )
}
