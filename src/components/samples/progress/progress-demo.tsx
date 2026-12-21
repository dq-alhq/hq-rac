import { ProgressBar, ProgressCircle, ProgressList } from '@/components/ui/progress'

export default () => {
  return (
    <div className='flex w-full flex-col items-center gap-4'>
      <ProgressBar isIndeterminate />
      <ProgressCircle isIndeterminate />
      <ProgressList aria-label='Checkout' selectedKey='payment'>
        <ProgressList.Item id='cart'>Cart</ProgressList.Item>
        <ProgressList.Item id='shipping'>Shipping</ProgressList.Item>
        <ProgressList.Item id='payment'>Payment</ProgressList.Item>
        <ProgressList.Item id='review'>Review</ProgressList.Item>
      </ProgressList>
    </div>
  )
}
