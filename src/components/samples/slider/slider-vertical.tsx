'use client'

import { Slider } from '@/components/ui/slider'

export default () => {
  return (
    <div className='flex gap-4'>
      <Slider label='Low' showOutput defaultValue={[30]} maxValue={100} orientation='vertical' />
      <Slider label='Mid' showOutput defaultValue={[50]} maxValue={100} orientation='vertical' />
      <Slider label='High' showOutput defaultValue={[70]} maxValue={100} orientation='vertical' />
    </div>
  )
}
