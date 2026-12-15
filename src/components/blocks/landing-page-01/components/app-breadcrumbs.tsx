'use client'

import { Breadcrumbs } from '@/components/ui/breadcrumbs'

export function AppBreadcrumbs() {
  return (
    <Breadcrumbs>
      <Breadcrumbs.Item href='#'>App</Breadcrumbs.Item>
      <Breadcrumbs.Item href='#'>Block</Breadcrumbs.Item>
      <Breadcrumbs.Item>Page</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}
