'use client'
import React from 'react'
import {
  Disclosure as AriaDisclosure,
  DisclosurePanel as AriaDisclosurePanel,
  Button,
  Heading,
  type DisclosurePanelProps as AriaDisclosurePanelProps,
  type DisclosureProps as AriaDisclosureProps,
  type ButtonProps,
} from 'react-aria-components/Disclosure'

import { cx } from './utils'

export interface DisclosureProps extends AriaDisclosureProps {
  children: React.ReactNode
}

function Collapsible(props: DisclosureProps) {
  return (
    <AriaDisclosure
      className={cx(props.className, 'group/collapsible data-disabled:**:text-muted-foreground')}
      {...props}
    />
  )
}

function CollapsibleTrigger(props: ButtonProps) {
  return (
    <Heading>
      <Button slot='trigger' {...props} />
    </Heading>
  )
}

export interface DisclosurePanelProps extends AriaDisclosurePanelProps {
  children: React.ReactNode
}

function CollapsibleContent(props: DisclosurePanelProps) {
  return (
    <AriaDisclosurePanel
      {...props}
      className={cx(
        props.className,
        'h-(--disclosure-panel-height) overflow-clip duration-200 motion-safe:transition-[height]',
      )}
    />
  )
}

Collapsible.Trigger = CollapsibleTrigger
Collapsible.Content = CollapsibleContent

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
