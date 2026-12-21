import { ListBox } from '../ui/list-box'

export const ListBoxCard = () => {
  return (
    <ListBox selectionMode='multiple' aria-label='Favorite animal'>
      <ListBox.Item>Aardvark</ListBox.Item>
      <ListBox.Item>Cat</ListBox.Item>
      <ListBox.Item>Dog</ListBox.Item>
      <ListBox.Item>Kangaroo</ListBox.Item>
      <ListBox.Item>Panda</ListBox.Item>
      <ListBox.Item>Snake</ListBox.Item>
    </ListBox>
  )
}
