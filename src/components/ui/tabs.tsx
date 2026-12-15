'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useSyncExternalStore } from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Tab as RACTab,
  TabList as RACTabList,
  TabPanels as RACTabPanels,
  TabPanel as RACTabPanel,
  Tabs as RACTabs,
  SelectionIndicator,
  type TabListProps,
  type TabPanelProps,
  type TabPanelsProps,
  type TabProps,
  type TabsProps,
} from 'react-aria-components/Tabs'

function Tabs(props: TabsProps) {
  return (
    <RACTabs
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'group/tabs flex max-w-full gap-4 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row',
          className,
        ),
      )}
    />
  )
}

const tabListStyles = cva('group/tab-list -m-1 flex max-w-full scrollbar-none overflow-x-auto overflow-y-clip p-1', {
  variants: {
    variant: {
      line: 'data-[orientation=horizontal]:border-b data-[orientation=horizontal]:pb-0 data-[orientation=vertical]:border-s data-[orientation=vertical]:ps-0',
      default: 'rounded-lg border',
    },
    orientation: {
      horizontal: 'w-fit flex-row',
      vertical: 'h-fit flex-col items-start',
    },
  },
})

function TabList<T>(props: TabListProps<T> & { variant?: 'line' | 'default' }) {
  return (
    <RACTabList
      {...props}
      data-variant={props.variant ?? 'default'}
      className={composeRenderProps(props.className, (className, renderProps) =>
        tabListStyles({ ...renderProps, variant: props.variant ?? 'default', className }),
      )}
    />
  )
}

function subscribeToHydration() {
  return () => {}
}
function Tab(props: TabProps) {
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  )
  return (
    <RACTab
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          "group relative inline-flex cursor-default items-center gap-x-2 rounded-md px-2 py-0.5 text-sm font-medium text-foreground transition forced-color-adjust-none [-webkit-tap-highlight-color:transparent] group-data-[orientation=horizontal]/tabs:justify-center group-data-[orientation=vertical]/tabs:w-full group-data-[variant=line]/tab-list:pb-1.5 group-data-[orientation=horizontal]/tabs:group-data-[variant=line]/tab-list:rounded-b-none group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tab-list:rounded-s-none group-data-[orientation=horizontal]/tabs:group-[.w-full]/tab-list:w-full focus-visible:ring-2 focus-visible:ring-ring/50 disabled:text-muted-foreground disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className,
        ),
      )}
    >
      {composeRenderProps(props.children, (children) => (
        <>
          {children}
          {isHydrated && (
            <SelectionIndicator className='absolute bottom-0 left-0 z-10 size-full group-disabled:-z-1 group-disabled:bg-muted group-disabled:mix-blend-normal group-data-[variant=default]/tab-list:rounded-md group-data-[variant=default]/tab-list:bg-white group-data-[variant=default]/tab-list:mix-blend-difference group-data-[variant=line]/tab-list:rounded-none group-data-[variant=line]/tab-list:bg-foreground group-data-[orientation=horizontal]/tabs:group-data-[variant=line]/tab-list:h-0.5 group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tab-list:w-0.5 motion-safe:transition-[translate,width,height]' />
          )}
        </>
      ))}
    </RACTab>
  )
}

function TabPanels<T>(props: TabPanelsProps<T>) {
  return (
    <RACTabPanels
      {...props}
      className={cn('relative h-(--tab-panel-height) overflow-clip motion-safe:transition-[height]', props.className)}
    />
  )
}

function TabPanel(props: TabPanelProps) {
  return (
    <RACTabPanel
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'box-border flex-1 text-sm text-foreground transition data-entering:opacity-0 data-exiting:absolute data-exiting:top-0 data-exiting:left-0 data-exiting:w-full data-exiting:opacity-0',
          className,
        ),
      )}
    />
  )
}

Tabs.Trigger = Tab
Tabs.List = TabList
Tabs.Contents = TabPanels
Tabs.Content = TabPanel

export { Tabs, TabList, Tab, TabPanels, TabPanel }
