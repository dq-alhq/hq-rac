import { createFileRoute, Outlet } from '@tanstack/react-router'

import AppNavbar from '@/components/layout/app-navbar'
import { Toaster } from '@/components/ui/toast'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <Toaster />
      <AppNavbar />
      <main className='mx-auto h-full min-h-[94svh] lg:max-w-(--breakpoint-2xl) xl:border-x'>
        <Outlet />
      </main>
    </>
  )
}
