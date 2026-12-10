import { createFileRoute } from '@tanstack/react-router'

import FieldSet from '@/components/samples/fields/field-set'
import PopoverDemo from '@/components/samples/popover/popover-demo'

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className='grid grid-cols-2 gap-4'>
      <FieldSet />
      <PopoverDemo />
    </div>
  )
}
