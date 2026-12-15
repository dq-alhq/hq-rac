import type { Key } from 'react-aria-components/Wizard'

import { IconMail } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { DL } from '@/components/ui/description-list'
import { isValid } from '@/components/ui/field'
import { TextField } from '@/components/ui/text-field'
import { Wizard } from '@/components/ui/wizard'

export default () => {
  const [step, setStep] = useState<Key>('details')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  // Only focus the field when Next changes the step.
  const [focusField, setFocusField] = useState(false)

  // A step is completed once its field is valid, and the steps before it are completed.
  let completedKeys: Key[] = []
  if (isValid('name', name)) {
    completedKeys.push('details')
    if (isValid('email', email)) {
      completedKeys.push('members')
    }
  }

  return (
    <Wizard
      selectedKey={step}
      onSelectionChange={(key) => {
        setStep(key)
        setFocusField(false)
      }}
      completedKeys={completedKeys}
    >
      <Wizard.StepList aria-label='Create project'>
        <Wizard.Step id='details'>Details</Wizard.Step>
        <Wizard.Step id='members'>Members</Wizard.Step>
        <Wizard.Step id='review'>Review</Wizard.Step>
      </Wizard.StepList>
      <Wizard.Panels>
        <Wizard.Panel id='details'>
          <TextField name='name' label='Name' isRequired value={name} onChange={setName} autoFocus={focusField} />
        </Wizard.Panel>
        <Wizard.Panel id='members'>
          <TextField
            name='email'
            label='Email'
            description='Invite someone to work on the project with you.'
            isRequired
            prefix={<IconMail />}
            type='email'
            value={email}
            onChange={setEmail}
            autoFocus={focusField}
          />
        </Wizard.Panel>
        <Wizard.Panel id='review'>
          <DL>
            <DL.Item term='Name' details={name || 'None'} />
            <DL.Item term='Email' details={email || 'None'} />
          </DL>
        </Wizard.Panel>
      </Wizard.Panels>
      <div className='flex justify-between'>
        <Button slot='previous' variant='secondary'>
          Back
        </Button>
        {step === 'review' ? (
          <Button onPress={() => alert(`Created ${name}!\nEmail: ${email}`)}>Create project</Button>
        ) : (
          <Button slot='next' onPress={() => setFocusField(true)}>
            Next
          </Button>
        )}
      </div>
    </Wizard>
  )
}
