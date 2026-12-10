import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button>Add tag...</Button>
      <Menu.Content isSearchable>
        <Menu.Item>News</Menu.Item>
        <Menu.Item>Travel</Menu.Item>
        <Menu.Item>Shopping</Menu.Item>
        <Menu.Item>Business</Menu.Item>
        <Menu.Item>Entertainment</Menu.Item>
        <Menu.Item>Food</Menu.Item>
        <Menu.Item>Technology</Menu.Item>
        <Menu.Item>Health</Menu.Item>
        <Menu.Item>Science</Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
