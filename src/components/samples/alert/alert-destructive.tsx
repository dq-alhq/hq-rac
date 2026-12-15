import { IconAlertCircle } from '@tabler/icons-react'

import { Alert } from '@/components/ui/alert'

export default () => {
  return (
    <Alert variant='destructive' className='max-w-md'>
      <IconAlertCircle />
      <Alert.Title>Payment failed</Alert.Title>
      <Alert.Description>
        Your payment could not be processed. Please check your payment method and try again.
      </Alert.Description>
    </Alert>
  )
}
