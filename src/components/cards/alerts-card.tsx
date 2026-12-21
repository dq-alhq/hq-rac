import { IconAlertCircle, IconAlertTriangle, IconCircleCheck, IconInfoCircle } from '@tabler/icons-react'

import { Alert } from '../ui/alert'
import { Button } from '../ui/button'

export const AlertsCard = () => {
  return (
    <div className='flex flex-col gap-2'>
      <Alert>
        <Alert.Title>Payment successful</Alert.Title>
        <Alert.Description>
          Your payment of $29.99 has been processed. A receipt has been sent to your email address.
        </Alert.Description>
        <Alert.Action>
          <Button size='xs' variant='outline'>
            Redeem
          </Button>
        </Alert.Action>
      </Alert>
      <Alert variant='destructive' className='max-w-md'>
        <IconAlertCircle />
        <Alert.Title>Payment failed</Alert.Title>
        <Alert.Description>
          Your payment could not be processed. Please check your payment method and try again.
        </Alert.Description>
      </Alert>
      <Alert variant='success'>
        <IconCircleCheck />
        <Alert.Title>Account updated successfully</Alert.Title>
        <Alert.Description>
          Your profile information has been saved. Changes will be reflected immediately.
        </Alert.Description>
      </Alert>
      <Alert variant='warning'>
        <IconAlertTriangle />
        <Alert.Title>Your subscription will expire in 3 days.</Alert.Title>
        <Alert.Description>
          Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.
        </Alert.Description>
      </Alert>
      <Alert variant='info'>
        <IconInfoCircle />
        <Alert.Title>New feature available</Alert.Title>
        <Alert.Description>
          We&apos;ve added dark mode support. You can enable it in your account settings.
        </Alert.Description>
      </Alert>
    </div>
  )
}
