import { ProgressBar, ProgressCircle } from '@/components/ui/progress'

export default () => {
  return (
    <div className='flex items-center gap-4'>
      <ProgressBar label='Progress' value={40} showOutput />
      <ProgressCircle label='Progress' value={40} showOutput />
    </div>
  )
}
