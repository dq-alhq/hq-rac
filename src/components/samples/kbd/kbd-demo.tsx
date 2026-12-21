import { Kbd } from '@/components/ui/kbd'

export default () => {
  return (
    <div className='flex flex-col items-center justify-center gap-4'>
      <Kbd.Group>
        <Kbd>⌘</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⇪</Kbd>
        <Kbd>⎇</Kbd>
        <Kbd>⌃</Kbd>
      </Kbd.Group>
      <Kbd.Group>
        <Kbd>⌃</Kbd>
        <span>+</span>
        <Kbd>B</Kbd>
      </Kbd.Group>
    </div>
  )
}
