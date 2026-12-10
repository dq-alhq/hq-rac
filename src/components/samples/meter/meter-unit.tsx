import { Meter } from '@/components/ui/meter'

export default () => {
  return <Meter minValue={200} maxValue={500} value={250} formatOptions={{ unit: 'megabyte', style: 'unit' }} />
}
