import { DialogTrigger } from 'react-aria-components/Dialog'

import { Button } from '@/components/ui/button'
import { AlertDialog } from '@/components/ui/dialog'
import { Modal } from '@/components/ui/modal'

export const Example = (args: any) => (
  <DialogTrigger>
    <Button variant='secondary'>Delete…</Button>
    <Modal>
      <AlertDialog {...args} />
    </Modal>
  </DialogTrigger>
)

Example.args = {
  title: 'Delete folder',
  children: 'Are you sure you want to delete "Documents"? All contents will be permanently destroyed.',
  variant: 'destructive',
  actionLabel: 'Delete',
}
