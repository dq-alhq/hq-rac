import { Button } from '@/components/ui/button'
import { FieldGroup, Form } from '@/components/ui/field'
import { Sheet } from '@/components/ui/sheet'
import { TextField } from '@/components/ui/text-field'

export default () => {
  return (
    <Sheet>
      <Button>Sheet</Button>
      <Sheet.Content>
        <Form>
          <Sheet.Header>
            <Sheet.Title>Subscribe to our newsletter</Sheet.Title>
            <Sheet.Description>
              Enter your information to subscribe to our newsletter and receive updates about new features and
              announcements.
            </Sheet.Description>
          </Sheet.Header>
          <Sheet.Body>
            <FieldGroup>
              <TextField isRequired autoFocus label='Name' placeholder='Enter your full name' />
              <TextField isRequired type='email' label='Email' placeholder='Enter your email' />
            </FieldGroup>
          </Sheet.Body>
          <Sheet.Footer>
            <Button slot='close' variant='secondary'>
              Cancel
            </Button>
            <Button type='submit'>Subscribe</Button>
          </Sheet.Footer>
        </Form>
      </Sheet.Content>
    </Sheet>
  )
}
