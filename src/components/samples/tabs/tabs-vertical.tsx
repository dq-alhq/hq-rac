import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'
import { TextField } from '@/components/ui/field'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { Tabs } from '@/components/ui/tabs'

export default () => {
  return (
    <Tabs orientation='vertical'>
      <Tabs.List aria-label='Settings'>
        <Tabs.Trigger id='general'>General</Tabs.Trigger>
        <Tabs.Trigger id='appearance'>Appearance</Tabs.Trigger>
        <Tabs.Trigger id='notifications'>Notifications</Tabs.Trigger>
        <Tabs.Trigger id='profile'>Profile</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Contents className='w-96'>
        <Tabs.Content id='general'>
          <Form className='flex flex-col gap-4'>
            <TextField label='Homepage' defaultValue='react-aria.adobe.com' />
            <Checkbox defaultSelected>Show sidebar</Checkbox>
            <Checkbox>Show status bar</Checkbox>
          </Form>
        </Tabs.Content>
        <Tabs.Content id='appearance'>
          <Form>
            <RadioGroup label='Theme' defaultValue='auto'>
              <Radio value='auto'>Auto</Radio>
              <Radio value='light'>Light</Radio>
              <Radio value='dark'>Dark</Radio>
            </RadioGroup>
            <RadioGroup label='Font size' defaultValue='medium'>
              <Radio value='small'>Small</Radio>
              <Radio value='medium'>Medium</Radio>
              <Radio value='large'>Large</Radio>
            </RadioGroup>
          </Form>
        </Tabs.Content>
        <Tabs.Content id='notifications'>
          <CheckboxGroup label='Notifications settings' defaultValue={['account', 'dms']}>
            <Checkbox value='account'>Account activity</Checkbox>
            <Checkbox value='mentions'>Mentions</Checkbox>
            <Checkbox value='dms'>Direct message</Checkbox>
            <Checkbox value='marketing'>Marketing emails</Checkbox>
          </CheckboxGroup>
        </Tabs.Content>
        <Tabs.Content id='profile'>
          <Form>
            <TextField label='Name' defaultValue='Devon Govett' />
            <TextField label='Username' defaultValue='@devongovett' />
            <Button>Update profile</Button>
          </Form>
        </Tabs.Content>
      </Tabs.Contents>
    </Tabs>
  )
}
