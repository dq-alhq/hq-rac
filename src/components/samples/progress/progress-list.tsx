import { ProgressList } from '@/components/ui/progress'

export default () => {
  return (
    <ProgressList aria-label='Checkout' selectedKey='payment'>
      <ProgressList.Item id='cart'>Cart</ProgressList.Item>
      <ProgressList.Item id='shipping'>Shipping</ProgressList.Item>
      <ProgressList.Item id='payment'>Payment</ProgressList.Item>
      <ProgressList.Item id='review'>Review</ProgressList.Item>
    </ProgressList>
  )
}
