import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTiktok,
  IconClipboard,
  IconCopy,
  IconCut,
  IconDots,
  IconMail,
  IconSend,
} from '@tabler/icons-react'

import { Button } from '@/components/ui/button'
import { Description, Title } from '@/components/ui/field'
import { Menu } from '@/components/ui/menu'

export default () => {
  return (
    <Menu>
      <Button aria-label='Actions' variant='secondary'>
        <IconDots />
      </Button>
      <Menu.Content>
        <Menu.Item textValue='Copy' shortcut='⌘C'>
          <IconCopy />
          <Title>Copy</Title>
          <Description>Copy the selected text</Description>
        </Menu.Item>
        <Menu.Item textValue='Cut' shortcut='⌘X'>
          <IconCut />
          <Title>Cut</Title>
          <Description>Cut the selected text</Description>
        </Menu.Item>
        <Menu.Item textValue='Paste' shortcut='⌘V'>
          <IconClipboard />
          <Title>Paste</Title>
          <Description>Paste the copied text</Description>
        </Menu.Item>
        <Menu.Separator />
        <Menu.SubMenu>
          <Menu.Item textValue='Share' shortcut='⇧⌘S'>
            <IconSend />
            Share
          </Menu.Item>
          <Menu.Content>
            <Menu.Item textValue='Email' shortcut='⇧⌘E'>
              <IconMail />
              Email
            </Menu.Item>
            <Menu.Item textValue='Facebook' shortcut='⇧⌘F'>
              <IconBrandFacebook />
              Facebook
            </Menu.Item>
            <Menu.Item textValue='Instagram' shortcut='⇧⌘I'>
              <IconBrandInstagram />
              Instagram
            </Menu.Item>
            <Menu.Item textValue='TikTok' shortcut='⇧⌘T'>
              <IconBrandTiktok />
              TikTok
            </Menu.Item>
          </Menu.Content>
        </Menu.SubMenu>
      </Menu.Content>
    </Menu>
  )
}
