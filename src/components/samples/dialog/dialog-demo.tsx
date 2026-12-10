import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { FieldGroup, Form } from '@/components/ui/field'
import { TextField } from '@/components/ui/text-field'

export default () => {
  return (
    <Dialog>
      <Button>Sign up…</Button>
      <DialogContent>
        <Form>
          <Dialog.Header>
            <Dialog.Title>Subscribe to our newsletter</Dialog.Title>
            <Dialog.Description>
              Enter your information to subscribe to our newsletter and receive updates about new features and
              announcements.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>
            <FieldGroup>
              <TextField isRequired autoFocus label='Name' placeholder='Enter your full name' />
              <TextField isRequired type='email' label='Email' placeholder='Enter your email' />
            </FieldGroup>
          </Dialog.Body>
          <Dialog.Footer>
            <Button slot='close' variant='secondary'>
              Cancel
            </Button>
            <Button type='submit'>Subscribe</Button>
          </Dialog.Footer>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
