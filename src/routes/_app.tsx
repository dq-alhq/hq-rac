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
      <main className='mx-auto h-full min-h-[94svh] p-4 sm:p-6 lg:max-w-(--breakpoint-2xl) lg:p-8 xl:border-x'>
        <Outlet />
      </main>
    </>
  )
}
