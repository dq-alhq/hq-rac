import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button className='rounded-full' size='icon' variant='ghost'>
        <Avatar>
          <Avatar.Image alt='shadcn' src='https://github.com/shadcn.png' />
          <Avatar.Fallback>CN</Avatar.Fallback>
        </Avatar>
      </Button>
      <Menu.Content className='w-32'>
        <Menu.Section>
          <Menu.Item>Profile</Menu.Item>
          <Menu.Item>Billing</Menu.Item>
          <Menu.Item>Settings</Menu.Item>
        </Menu.Section>
        <Menu.Separator />
        <Menu.Section>
          <Menu.Item variant='destructive'>Log out</Menu.Item>
        </Menu.Section>
      </Menu.Content>
    </Menu>
  )
}
