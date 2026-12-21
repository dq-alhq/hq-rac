import { ListBox } from '@/components/ui/list-box'

export default () => {
  return (
    <ListBox aria-label='Favorite animal'>
      <ListBox.Item>Aardvark</ListBox.Item>
      <ListBox.Item>Cat</ListBox.Item>
      <ListBox.Item>Dog</ListBox.Item>
      <ListBox.Item>Kangaroo</ListBox.Item>
      <ListBox.Item>Panda</ListBox.Item>
      <ListBox.Item>Snake</ListBox.Item>
    </ListBox>
  )
}
