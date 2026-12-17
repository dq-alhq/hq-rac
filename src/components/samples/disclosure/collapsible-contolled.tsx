'use client'

import { useState } from 'react'

import { Collapsible } from '@/components/ui/collapsible'

export default () => {
  const [expanded, setExpanded] = useState(false)

  return (
    <Collapsible isExpanded={expanded} onExpandedChange={setExpanded}>
      <Collapsible.Trigger>Add tax details</Collapsible.Trigger>
      <Collapsible.Content>
        You can add your tax information to your invoices, including your company name, tax ID, and billing address.
      </Collapsible.Content>
    </Collapsible>
  )
}
