import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default () => {
  return (
    <Dialog>
      <Button variant='outline'>No Close Button</Button>
      <Dialog.Content showCloseButton={false}>
        <Dialog.Header>
          <Dialog.Title>No Close Button</Dialog.Title>
          <Dialog.Description>
            This dialog. doesn&apos;t have a close button in the top-right corner.
          </Dialog.Description>
        </Dialog.Header>
      </Dialog.Content>
    </Dialog>
  )
}
