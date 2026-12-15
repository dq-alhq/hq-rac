import type { Key } from 'react-aria-components'

import { IconMail } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { DL } from '@/components/ui/description-list'
import { Form } from '@/components/ui/field'
import { TextField } from '@/components/ui/text-field'
import { Wizard } from '@/components/ui/wizard'

export default () => {
  const [step, setStep] = useState<Key>('details')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const [focusTarget, setFocusTarget] = useState<'content' | 'back' | null>(null)

  function advanceToStep(key: Key) {
    setStep(key)
    setFocusTarget('content')
  }

  return (
    <Wizard
      selectedKey={step}
      onSelectionChange={(key) => {
        setStep(key)
        setFocusTarget(null)
      }}
    >
      <Wizard.StepList aria-label='Create project'>
        <Wizard.Step id='details'>Details</Wizard.Step>
        <Wizard.Step id='members'>Members</Wizard.Step>
        <Wizard.Step id='review'>Review</Wizard.Step>
      </Wizard.StepList>
      <Wizard.Panels>
        <Wizard.Panel id='details'>
          <Form
            action={(formData) => {
              setName(formData.get('name') as string)
              advanceToStep('members')
            }}
          >
            <TextField name='name' label='Name' isRequired defaultValue={name} />
            <div className='flex justify-between'>
              <Button slot='previous' type='button' variant='outline'>
                Back
              </Button>
              <Button type='submit'>Next</Button>
            </div>
          </Form>
        </Wizard.Panel>
        <Wizard.Panel id='members'>
          <Form
            action={(formData) => {
              setEmail(formData.get('email') as string)
              advanceToStep('review')
            }}
          >
            <TextField
              name='email'
              label='Email'
              description='Invite someone to work on the project with you.'
              isRequired
              prefix={<IconMail />}
              type='email'
              defaultValue={email}
              autoFocus={focusTarget === 'content'}
            />
            <div className='flex justify-between'>
              <Button slot='previous' type='button' variant='outline' autoFocus={focusTarget === 'back'}>
                Back
              </Button>
              <Button type='submit'>Next</Button>
            </div>
          </Form>
        </Wizard.Panel>
        <Wizard.Panel id='review'>
          <Form action={() => alert(`Created ${name}!\nEmail: ${email}`)}>
            <DL>
              <DL.Item term='Name' details={name || 'None'} />
              <DL.Item term='Email' details={email || 'None'} />
            </DL>
            <div className='flex justify-between'>
              <Button slot='previous' type='button' variant='secondary' onPress={() => setFocusTarget('back')}>
                Back
              </Button>
              <Button type='submit' autoFocus={focusTarget === 'content'}>
                Create project
              </Button>
            </div>
          </Form>
        </Wizard.Panel>
      </Wizard.Panels>
    </Wizard>
  )
}
