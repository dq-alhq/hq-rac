'use client'

import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useSyncExternalStore } from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanels as AriaTabPanels,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  SelectionIndicator,
  type TabListProps,
  type TabPanelProps,
  type TabPanelsProps,
  type TabProps,
  type TabsProps,
} from 'react-aria-components/Tabs'

function Tabs(props: TabsProps) {
  return (
    <AriaTabs
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'group/tabs flex data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:gap-4 data-[orientation=vertical]:flex-row data-[orientation=vertical]:gap-8',
          className,
        ),
      )}
    />
  )
}

const tabListStyles = cva('group/tab-list -m-1 flex scrollbar-none overflow-x-auto overflow-y-clip p-1', {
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
    <AriaTabList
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
    <AriaTab
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          "group relative z-1 inline-flex cursor-default items-center gap-x-2 rounded-md px-2 py-0.5 text-sm font-medium whitespace-nowrap text-foreground transition forced-color-adjust-none [-webkit-tap-highlight-color:transparent] group-data-[orientation=horizontal]/tabs:justify-center group-data-[orientation=vertical]/tabs:w-full group-data-[variant=line]/tab-list:pb-1.5 group-data-[orientation=horizontal]/tabs:group-data-[variant=line]/tab-list:rounded-b-none group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tab-list:rounded-s-none group-data-[orientation=horizontal]/tabs:group-[.w-full]/tab-list:w-full focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:text-muted-foreground data-disabled:opacity-50 group-data-[variant=default]/tab-list:data-selected:text-primary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className,
        ),
      )}
    >
      {composeRenderProps(props.children, (children) => (
        <>
          {children}
          {isHydrated && (
            <SelectionIndicator className='absolute bottom-0 left-0 size-full group-data-disabled:bg-muted group-data-[variant=default]/tab-list:rounded-md group-data-[variant=default]/tab-list:bg-primary group-data-[variant=default]/tab-list:mix-blend-color group-data-[variant=line]/tab-list:rounded-none group-data-[variant=line]/tab-list:bg-primary group-data-[orientation=horizontal]/tabs:group-data-[variant=line]/tab-list:h-0.5 group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tab-list:w-0.5 motion-safe:transition-[translate,width,height]' />
          )}
        </>
      ))}
    </AriaTab>
  )
}

function TabPanels<T>(props: TabPanelsProps<T>) {
  return (
    <AriaTabPanels
      {...props}
      className={cn(
        'relative h-(--tab-panel-height) w-(--tab-panel-width) overflow-clip motion-safe:transition-[height,weight]',
        props.className,
      )}
    />
  )
}

function TabPanel(props: TabPanelProps) {
  return (
    <AriaTabPanel
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'box-border flex-1 text-sm transition data-entering:opacity-0 data-exiting:absolute data-exiting:top-0 data-exiting:left-0 data-exiting:w-full data-exiting:opacity-0',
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
