import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Form } from '@/components/ui/field'
import { TextField } from '@/components/ui/text-field'
import { ToggleGroup } from '@/components/ui/toggle'

const spacingOptions = [
  {
    className: '[--card-spacing:--spacing(4)]',
    label: '16px',
    value: '4',
  },
  {
    className: '[--card-spacing:--spacing(5)]',
    label: '20px',
    value: '5',
  },
  {
    className: '[--card-spacing:--spacing(6)]',
    label: '24px',
    value: '6',
  },
  {
    className: '[--card-spacing:--spacing(8)]',
    label: '32px',
    value: '8',
  },
]

export default () => {
  const [spacing, setSpacing] = useState('4')
  const selectedSpacing = spacingOptions.find((option) => option.value === spacing)

  return (
    <div className='mx-auto grid w-full max-w-sm gap-4'>
      <ToggleGroup
        className='justify-center'
        onSelectionChange={(value) => setSpacing([...value].join(''))}
        selectionMode='single'
        selectedKeys={[spacing]}
      >
        {spacingOptions.map((option) => (
          <ToggleGroup.Item key={option.value} id={option.value}>
            {option.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
      <Card className={selectedSpacing?.className}>
        <Card.Header>
          <Card.Title>Login to your account</Card.Title>
          <Card.Description>Enter your email below to login to your account</Card.Description>
          <Card.Action>
            <Button variant='link'>Sign Up</Button>
          </Card.Action>
        </Card.Header>
        <Card.Content>
          <Form>
            <TextField label='Email' id='email-spacing' placeholder='m@example.com' isRequired type='email' />
            <TextField label='Password' id='password-spacing' isRequired type='password' />
          </Form>
        </Card.Content>
        <Card.Footer className='flex-col gap-2'>
          <Button className='w-full' type='submit'>
            Login
          </Button>
          <Button className='w-full' variant='outline'>
            Login with Google
          </Button>
        </Card.Footer>
      </Card>
    </div>
  )
}
