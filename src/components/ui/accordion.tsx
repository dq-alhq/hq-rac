'use client'

import type { ReactNode } from 'react'

import { IconChevronDown } from '@tabler/icons-react'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components'
import {
  Button,
  type ButtonProps,
  Disclosure,
  DisclosureGroup,
  type DisclosureGroupProps,
  DisclosurePanel,
  type DisclosurePanelProps,
  type DisclosureProps,
  Heading,
} from 'react-aria-components/DisclosureGroup'

const Accordion = (props: DisclosureGroupProps) => (
  <DisclosureGroup
    className={composeRenderProps(props.className, (className) => cn('flex w-full flex-col', className))}
    {...props}
  />
)

const AccordionItem = (props: DisclosureProps) => (
  <Disclosure className={cn(props.className, 'not-last:border-b')} {...props} />
)

const AccordionTrigger = ({ children, ...props }: Omit<ButtonProps, 'children'> & { children: ReactNode }) => (
  <Heading className='flex'>
    <Button
      className={composeRenderProps(props.className, (className) =>
        cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 **:[svg]:shrink-0",
          className,
        ),
      )}
      data-slot='accordion-trigger'
      slot='trigger'
      {...props}
    >
      {children}
      <IconChevronDown className='pointer-events-none ml-auto shrink-0 text-muted-foreground transition-transform group-aria-expanded/accordion-trigger:rotate-180' />
    </Button>
  </Heading>
)

const AccordionContent = (props: DisclosurePanelProps) => (
  <DisclosurePanel
    className={composeRenderProps(props.className, (className) =>
      cn('h-(--disclosure-panel-height) overflow-clip text-sm transition-[height] duration-200', className),
    )}
    {...props}
  />
)

Accordion.Content = AccordionContent
Accordion.Item = AccordionItem
Accordion.Trigger = AccordionTrigger

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
