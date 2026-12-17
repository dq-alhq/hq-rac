import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export default () => {
  return (
    <Dialog>
      <Button variant='outline'>Sticky Footer</Button>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Sticky Footer</Dialog.Title>
          <Dialog.Description>
            This dialog. has a sticky footer that stays visible while the content scrolls.
          </Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          {Array.from({ length: 10 }).map((_, index) => (
            <p className='mb-4 leading-normal' key={index}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          ))}
        </Dialog.Body>
        <Dialog.Footer>
          <Button slot='close' variant='outline'>
            Close
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  )
}
