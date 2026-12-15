import { Wizard } from '@/components/ui/wizard'

let steps = [
  { id: 'account', label: 'Account', content: 'Choose a username and password.' },
  { id: 'profile', label: 'Profile', content: 'Add a photo and a short bio.' },
  { id: 'settings', label: 'Settings', content: 'Choose which notifications you receive.' },
  { id: 'confirm', label: 'Confirm', content: 'Check your details, then create your account.' },
]
export default () => {
  return (
    <Wizard>
      <Wizard.StepList aria-label='Sign up' items={steps}>
        {(step) => <Wizard.Step>{step.label}</Wizard.Step>}
      </Wizard.StepList>
      <Wizard.Panels items={steps}>{(step) => <Wizard.Panel>{step.content}</Wizard.Panel>}</Wizard.Panels>
      <Wizard.Buttons />
    </Wizard>
  )
}
