'use client'

import { IconChevronRight } from '@tabler/icons-react'
import { useState } from 'react'

import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Dialog } from '@/components/ui/dialog'
import { Form } from '@/components/ui/field'
import { TextField } from '@/components/ui/field'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { Sheet } from '@/components/ui/sheet'

import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { FieldGroup, NumberField } from '../ui/field'
import { Menu } from '../ui/menu'
import { Popover } from '../ui/popover'
import { Tooltip } from '../ui/tooltip'

export const OverlaysCard = () => {
  return (
    <Card>
      <Card.Content className='flex flex-wrap justify-around'>
        <MenuDemo />
        <PopoverDemo />
        <DialogDemo />
        <SheetDemo />
        <TooltipDemo />
      </Card.Content>
    </Card>
  )
}

const MenuDemo = () => {
  return (
    <Menu>
      <Button size='xs'>Menu</Button>
      <Menu.Content>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item onAction={() => alert('delete')}>Delete…</Menu.Item>
        <Menu.SubMenu>
          <Menu.Item>Share</Menu.Item>
          <Menu.Content>
            <Menu.Item>Email</Menu.Item>
            <Menu.Item>SMS</Menu.Item>
            <Menu.Item>Instagram</Menu.Item>
          </Menu.Content>
        </Menu.SubMenu>
        <Menu.Separator />
        <Menu.Section selectionMode='multiple' defaultSelectedKeys={['files']} title='Show'>
          <Menu.Item id='files'>Show files</Menu.Item>
          <Menu.Item id='folders'>Show folders</Menu.Item>
        </Menu.Section>
        <Menu.Item onAction={() => alert('open')}>Open</Menu.Item>
        <Menu.Item onAction={() => alert('rename')}>Rename…</Menu.Item>
        <Menu.Item onAction={() => alert('duplicate')}>Duplicate</Menu.Item>
        <Menu.Item variant='destructive' onAction={() => alert('delete')}>
          Delete…
        </Menu.Item>
      </Menu.Content>
    </Menu>
  )
}
const PopoverDemo = () => {
  return (
    <Popover>
      <Button size='xs'>Popover</Button>
      <Popover.Content>
        <Popover.Header>
          <Popover.Title>Dimensions</Popover.Title>
          <Popover.Description>Set the dimensions for the layer.</Popover.Description>
        </Popover.Header>
        <FieldGroup className='gap-4'>
          <NumberField name='width' formatOptions={{ style: 'percent' }} label='Width' defaultValue={100} />
          <NumberField name='height' formatOptions={{ style: 'percent' }} label='Height' defaultValue={25} />
        </FieldGroup>
      </Popover.Content>
    </Popover>
  )
}
const TooltipDemo = () => {
  return (
    <Tooltip>
      <Button size='xs'>Tooltip</Button>
      <Tooltip.Content>
        Hello, I am a tooltip. You can put any content you want here, including buttons, switches, and other interactive
        elements.
      </Tooltip.Content>
    </Tooltip>
  )
}
const DialogDemo = () => {
  return (
    <Dialog>
      <Button size='xs'>Dialog</Button>
      <Dialog.Content>
        <Form>
          <Dialog.Header>
            <Dialog.Title>Subscribe to our newsletter</Dialog.Title>
            <Dialog.Description>
              Enter your information to subscribe to our newsletter and receive updates about new features and
              announcements.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>
            <FieldGroup>
              <TextField isRequired autoFocus label='Name' placeholder='Enter your full name' />
              <TextField isRequired type='email' label='Email' placeholder='Enter your email' />
            </FieldGroup>
          </Dialog.Body>
          <Dialog.Footer>
            <Button slot='close' variant='secondary'>
              Cancel
            </Button>
            <Button type='submit'>Subscribe</Button>
          </Dialog.Footer>
        </Form>
      </Dialog.Content>
    </Dialog>
  )
}
const SheetDemo = () => {
  const [workspaceName, setWorkspaceName] = useState('Design studio')
  const [access, setAccess] = useState('invite-only')
  const [permissions, setPermissions] = useState(['comments', 'downloads'])
  return (
    <Sheet>
      <Button size='xs'>Sheet</Button>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Workspace settings</Sheet.Title>
          <Sheet.Description>Set up your workspace and manage how your team collaborates."</Sheet.Description>
        </Sheet.Header>
        <Sheet.Body className='gap-4'>
          <TextField
            value={workspaceName}
            onChange={setWorkspaceName}
            label='Workspace name'
            placeholder='Enter your workspace name'
          />
          <Sheet>
            <Button variant='secondary' className='self-start'>
              Team access
              <IconChevronRight />
            </Button>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>Team access</Sheet.Title>
                <Sheet.Description>
                  Choose who can join. Close this sheet. to return to your workspace."
                </Sheet.Description>
              </Sheet.Header>
              <Sheet.Body className='gap-4'>
                <RadioGroup label='Who can join?' value={access} onChange={setAccess}>
                  <Radio value='invite-only'>Invited people only</Radio>
                  <Radio value='domain'>Anyone with your company email</Radio>
                </RadioGroup>
                <Sheet>
                  <Button variant='secondary' className='self-start'>
                    Member permissions
                    <IconChevronRight />
                  </Button>
                  <Sheet.Content>
                    <Sheet.Header>
                      <Sheet.Title>Member permissions</Sheet.Title>
                      <Sheet.Description>
                        Choose what members can do. Close this sheet. to return to team access.
                      </Sheet.Description>
                    </Sheet.Header>
                    <Sheet.Body>
                      <CheckboxGroup label='Allow members to' value={permissions} onChange={setPermissions}>
                        <Checkbox value='comments'>Leave comments</Checkbox>
                        <Checkbox value='downloads'>Download files</Checkbox>
                        <Checkbox value='invites'>Invite teammates</Checkbox>
                        <Checkbox value='projects'>Create projects</Checkbox>
                      </CheckboxGroup>
                    </Sheet.Body>
                    <Sheet.Footer>
                      <Button slot='close' variant='primary'>
                        Back to team access
                      </Button>
                    </Sheet.Footer>
                  </Sheet.Content>
                </Sheet>
              </Sheet.Body>
              <Sheet.Footer>
                <Button slot='close' variant='primary'>
                  Back to workspace
                </Button>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet>
        </Sheet.Body>
        <Sheet.Footer>
          <Button slot='close' variant='primary'>
            Done
          </Button>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  )
}
