'use client'

import type { ReactNode } from 'react'

import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components'
import {
  Disclosure as AriaDisclosure,
  DisclosurePanel as AriaDisclosurePanel,
  Button,
  Heading,
  type DisclosurePanelProps as AriaDisclosurePanelProps,
  type DisclosureProps as AriaDisclosureProps,
  type ButtonProps,
} from 'react-aria-components/Disclosure'

export interface DisclosureProps extends AriaDisclosureProps {
  children: ReactNode
}

function Collapsible(props: DisclosureProps) {
  return (
    <AriaDisclosure
      className={composeRenderProps(props.className, (className) =>
        cn('group/collapsible disabled:**:text-muted-foreground', className),
      )}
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
  children: ReactNode
}

function CollapsibleContent(props: DisclosurePanelProps) {
  return (
    <AriaDisclosurePanel
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('h-(--disclosure-panel-height) overflow-clip duration-200 motion-safe:transition-[height]', className),
      )}
    />
  )
}

Collapsible.Trigger = CollapsibleTrigger
Collapsible.Content = CollapsibleContent

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
