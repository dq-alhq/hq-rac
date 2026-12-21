import { IconChevronDown } from '@tabler/icons-react'

import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Item } from '@/components/ui/item'
import { Menu } from '@/components/ui/menu'

const people = [
  {
    username: 'shadcn',
    avatar: 'https://github.com/shadcn.png',
    email: 'shadcn@vercel.com',
  },
  {
    username: 'maxleiter',
    avatar: 'https://github.com/maxleiter.png',
    email: 'maxleiter@vercel.com',
  },
  {
    username: 'evilrabbit',
    avatar: 'https://github.com/evilrabbit.png',
    email: 'evilrabbit@vercel.com',
  },
]

export default () => {
  return (
    <Menu className='w-56'>
      <Button variant='outline'>
        Select <IconChevronDown />
      </Button>
      <Menu.Content>
        <Menu.Section>
          {people.map((person) => (
            <Menu.Item key={person.username} className='p-0'>
              <Item className='w-full p-2' size='xs'>
                <Item.Media>
                  <Avatar className='size-6.5'>
                    <Avatar.Image className='grayscale' src={person.avatar} />
                    <Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
                  </Avatar>
                </Item.Media>
                <Item.Content className='gap-0'>
                  <Item.Title>{person.username}</Item.Title>
                  <Item.Description className='leading-none'>{person.email}</Item.Description>
                </Item.Content>
              </Item>
            </Menu.Item>
          ))}
        </Menu.Section>
      </Menu.Content>
    </Menu>
  )
}
