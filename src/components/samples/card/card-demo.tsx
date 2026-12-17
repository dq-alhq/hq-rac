import { IconBrandGoogle, IconLogin } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FieldGroup } from '@/components/ui/field'
import { PasswordField, TextField } from '@/components/ui/text-field'

export default () => {
  return (
    <Card className='w-full max-w-sm'>
      <Card.Header>
        <Card.Title>Login to your account</Card.Title>
        <Card.Description>Enter your email below to login to your account</Card.Description>
        <Card.Action>
          <Button size='sm' variant='outline'>
            Sign Up
          </Button>
        </Card.Action>
      </Card.Header>
      <Card.Content>
        <FieldGroup>
          <TextField placeholder='m@example.com' isRequired type='email' label='Email' />
          <PasswordField placeholder='' isRequired label='Password' />
        </FieldGroup>
      </Card.Content>
      <Card.Footer className='mt-auto flex-col gap-2'>
        <Button className='w-full' type='submit'>
          <IconLogin />
          Login
        </Button>
        <Button className='w-full' variant='outline'>
          <IconBrandGoogle />
          Login with Google
        </Button>
      </Card.Footer>
    </Card>
  )
}
