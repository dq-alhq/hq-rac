import type { Key } from 'react-aria-components/Breadcrumbs'

import { useState } from 'react'

import { Breadcrumbs } from '@/components/ui/breadcrumbs'

export default () => {
  const [breadcrumbs, setBreadcrumbs] = useState([
    { id: 1, label: 'Home' },
    { id: 2, label: 'Trendy' },
    { id: 3, label: 'March 2022 Assets' },
  ])

  const navigate = (id: Key) => {
    const i = breadcrumbs.findIndex((item) => item.id === id)
    setBreadcrumbs(breadcrumbs.slice(0, i + 1))
  }

  return (
    <Breadcrumbs items={breadcrumbs} onAction={navigate}>
      {(item) => <Breadcrumbs.Item>{item.label}</Breadcrumbs.Item>}
    </Breadcrumbs>
  )
}
