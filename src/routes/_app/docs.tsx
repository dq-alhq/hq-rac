import { createFileRoute, Outlet } from '@tanstack/react-router'

import Aside from '@/components/layout/aside'

export const Route = createFileRoute('/_app/docs')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className='flex min-h-screen w-full flex-col lg:flex-row'>
      <div className='hidden lg:relative lg:block lg:flex-none'>
        <Aside />
      </div>
      <div className='w-full min-w-0'>
        <Outlet />
      </div>
    </div>
  )
}
