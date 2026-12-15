import { Toggle } from '@/components/ui/toggle'

export default () => {
  return <Toggle>{({ isSelected }) => (isSelected ? 'Selected' : 'Not Selected')}</Toggle>
}
