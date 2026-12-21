import { Button } from '@/components/ui/button'
import { FieldGroup, NumberField } from '@/components/ui/field'
import { Popover } from '@/components/ui/popover'

export default () => {
  return (
    <Popover>
      <Button variant='outline'>Open Popover</Button>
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
