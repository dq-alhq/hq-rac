import { IconMail } from '@tabler/icons-react'
import { useState } from 'react'
import { Wizard, WizardPanel, WizardPanels, WizardStep, WizardStepList, type Key } from 'react-aria-components/Wizard'

import { Button } from '@/components/ui/button'
import { DL } from '@/components/ui/description-list'
import { isValid } from '@/components/ui/field'
import { TextField } from '@/components/ui/text-field'

export default () => {
  const [step, setStep] = useState<Key>('details')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  // Only focus the field when Save advances to the next step.
  const [focusField, setFocusField] = useState(false)

  // Each step is completed once its field is valid, in any order.
  const completedKeys: Key[] = []
  if (isValid('name', name)) {
    completedKeys.push('details')
  }
  if (isValid('email', email)) {
    completedKeys.push('members')
  }

  return (
    <Wizard
      selectedKey={step}
      onSelectionChange={(key) => {
        setStep(key)
        setFocusField(false)
      }}
      allowsSelectingIncompleteSteps
      completedKeys={completedKeys}
    >
      <WizardStepList aria-label='Create project'>
        <WizardStep id='details'>Details</WizardStep>
        <WizardStep id='members'>Members</WizardStep>
        <WizardStep id='review'>Review</WizardStep>
      </WizardStepList>
      <WizardPanels>
        <WizardPanel id='details'>
          <TextField name='name' label='Name' isRequired value={name} onChange={setName} autoFocus={focusField} />
        </WizardPanel>
        <WizardPanel id='members'>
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
        </WizardPanel>
        <WizardPanel id='review'>
          <DL>
            <DL.Item term='Name' details={name || 'None'} />
            <DL.Item term='Email' details={email || 'None'} />
          </DL>
        </WizardPanel>
      </WizardPanels>
      <div className='flex justify-between'>
        <Button slot='previous' variant='outline'>
          Back
        </Button>
        {step === 'review' ? (
          <Button isDisabled={completedKeys.length < 2} onPress={() => alert(`Created ${name}!\nEmail: ${email}`)}>
            Create project
          </Button>
        ) : (
          <Button slot='next' onPress={() => setFocusField(true)}>
            Next
          </Button>
        )}
      </div>
    </Wizard>
  )
}
