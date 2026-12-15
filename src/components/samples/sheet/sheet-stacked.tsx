'use client'

import { IconChevronRight } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { Sheet } from '@/components/ui/sheet'
import { TextField } from '@/components/ui/text-field'

const positions = ['left', 'right', 'top', 'bottom', 'start', 'end', 'center'] as const
export default () => {
  const [workspaceName, setWorkspaceName] = useState('Design studio')
  const [access, setAccess] = useState('invite-only')
  const [permissions, setPermissions] = useState(['comments', 'downloads'])

  const [position, setPosition] = useState<(typeof positions)[number]>('left')

  return (
    <div className='flex flex-col gap-4'>
      <RadioGroup
        label='Sheet position'
        value={position}
        onChange={(v) => setPosition(v as (typeof positions)[number])}
        orientation='horizontal'
      >
        {positions.map((position) => (
          <Radio key={position} value={position}>
            {position}
          </Radio>
        ))}
      </RadioGroup>
      <Sheet>
        <Button variant='outline'>Workspace settings</Button>
        <Sheet.Content position={position}>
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
              <Sheet.Content position={position}>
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
                    <Sheet.Content position={position}>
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
    </div>
  )
}
