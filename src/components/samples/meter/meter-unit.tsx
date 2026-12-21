import { Meter } from '@/components/ui/meter'

export default () => {
  return (
    <div className='w-full space-y-2'>
      <Meter showOutput label='Spent' minValue={200} maxValue={500} value={275} formatOptions={{ style: 'decimal' }} />
      <Meter showOutput label='Quota' minValue={200} maxValue={500} value={275} formatOptions={{ style: 'percent' }} />
      <Meter
        showOutput
        label='Size'
        minValue={200}
        maxValue={500}
        value={275}
        formatOptions={{ unit: 'megabyte', style: 'unit' }}
      />
      <Meter
        showOutput
        label='Spent'
        minValue={200}
        maxValue={500}
        value={275}
        formatOptions={{ currency: 'USD', style: 'currency' }}
      />
    </div>
  )
}
