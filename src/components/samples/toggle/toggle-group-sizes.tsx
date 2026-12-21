import { ToggleGroup } from '@/components/ui/toggle'

export default () => {
  return (
    <div className='flex flex-col gap-4'>
      <ToggleGroup defaultSelectedKeys={['left']} size='xs'>
        <ToggleGroup.Item aria-label='Toggle left' id='left'>
          Left
        </ToggleGroup.Item>
        <ToggleGroup.Item aria-label='Toggle right' id='right'>
          Right
        </ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup defaultSelectedKeys={['left']} size='sm'>
        <ToggleGroup.Item aria-label='Toggle left' id='left'>
          Left
        </ToggleGroup.Item>
        <ToggleGroup.Item aria-label='Toggle right' id='right'>
          Right
        </ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup defaultSelectedKeys={['top']} size='md'>
        <ToggleGroup.Item aria-label='Toggle top' id='top'>
          Top
        </ToggleGroup.Item>
        <ToggleGroup.Item aria-label='Toggle bottom' id='bottom'>
          Bottom
        </ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup defaultSelectedKeys={['top']} size='lg'>
        <ToggleGroup.Item aria-label='Toggle top' id='top'>
          Top
        </ToggleGroup.Item>
        <ToggleGroup.Item aria-label='Toggle bottom' id='bottom'>
          Bottom
        </ToggleGroup.Item>
      </ToggleGroup>
    </div>
  )
}
