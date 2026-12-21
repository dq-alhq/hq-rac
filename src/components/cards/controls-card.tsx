import { Card } from '../ui/card'
import { Checkbox } from '../ui/checkbox'
import { Radio, RadioGroup } from '../ui/radio'
import { Switch } from '../ui/switch'

export const ControlsCard = () => {
  return (
    <Card>
      <Card.Content className='flex flex-wrap gap-4'>
        <Switch>Switch</Switch>
        <Checkbox>Checkbox</Checkbox>
        <RadioGroup aria-label='Options' orientation='horizontal'>
          <Radio value='1'>1</Radio>
          <Radio value='2'>2</Radio>
        </RadioGroup>
      </Card.Content>
    </Card>
  )
}
