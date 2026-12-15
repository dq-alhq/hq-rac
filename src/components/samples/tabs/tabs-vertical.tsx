import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxGroup } from '@/components/ui/checkbox'
import { Form } from '@/components/ui/field'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@/components/ui/tabs'
import { TextField } from '@/components/ui/text-field'

export default () => {
  return (
    <Tabs orientation='vertical'>
      <TabList aria-label='Settings'>
        <Tab id='general'>General</Tab>
        <Tab id='appearance'>Appearance</Tab>
        <Tab id='notifications'>Notifications</Tab>
        <Tab id='profile'>Profile</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id='general'>
          <Form className='flex flex-col gap-4'>
            <TextField label='Homepage' defaultValue='react-aria.adobe.com' />
            <Checkbox defaultSelected>Show sidebar</Checkbox>
            <Checkbox>Show status bar</Checkbox>
          </Form>
        </TabPanel>
        <TabPanel id='appearance'>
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
        </TabPanel>
        <TabPanel id='notifications'>
          <CheckboxGroup label='Notifications settings' defaultValue={['account', 'dms']}>
            <Checkbox value='account'>Account activity</Checkbox>
            <Checkbox value='mentions'>Mentions</Checkbox>
            <Checkbox value='dms'>Direct message</Checkbox>
            <Checkbox value='marketing'>Marketing emails</Checkbox>
          </CheckboxGroup>
        </TabPanel>
        <TabPanel id='profile'>
          <Form>
            <TextField label='Name' defaultValue='Devon Govett' />
            <TextField label='Username' defaultValue='@devongovett' />
            <Button>Update profile</Button>
          </Form>
        </TabPanel>
      </TabPanels>
    </Tabs>
  )
}
