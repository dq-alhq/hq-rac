import type { Key } from 'react-aria-components/Wizard'

import { useState } from 'react'

import { Wizard } from '@/components/ui/wizard'

export default () => {
  const [step, setStep] = useState<Key>('members')

  return (
    <div className='flex flex-col gap-4'>
      <Wizard selectedKey={step} onSelectionChange={setStep}>
        <Wizard.StepList aria-label='Create project'>
          <Wizard.Step id='details'>Details</Wizard.Step>
          <Wizard.Step id='members'>Members</Wizard.Step>
          <Wizard.Step id='review'>Review</Wizard.Step>
        </Wizard.StepList>
        <Wizard.Panels>
          <Wizard.Panel id='details'>Name your project and choose who can see it.</Wizard.Panel>
          <Wizard.Panel id='members'>Invite people to work on the project with you.</Wizard.Panel>
          <Wizard.Panel id='review'>Check the details, then create the project.</Wizard.Panel>
        </Wizard.Panels>
        <Wizard.Buttons />
      </Wizard>
      <p>Current step: {step}</p>
    </div>
  )
}
