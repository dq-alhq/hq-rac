'use client'

import { IconChevronRight } from '@tabler/icons-react'
import { cn } from 'cn'
import { createContext, use, type ReactNode } from 'react'
import { Collection } from 'react-aria-components/Collection'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Button,
  NavigationTree as AriaNavigationTree,
  NavigationTreeHeader as AriaNavigationTreeHeader,
  NavigationTreeItem as AriaNavigationTreeItem,
  NavigationTreeItemContent as AriaNavigationTreeItemContent,
  type NavigationTreeItemProps as AriaNavigationTreeItemProps,
  type NavigationTreeProps,
  NavigationTreeSection as AriaNavigationTreeSection,
  type NavigationTreeSectionProps,
} from 'react-aria-components/NavigationTree'

import { Link, type LinkProps } from './link'

const RenderLinkContext = createContext<LinkProps['render'] | undefined>(undefined)

function Nav<T>({ renderLink, children, ...props }: NavigationTreeProps<T> & { renderLink?: LinkProps['render'] }) {
  return (
    <RenderLinkContext.Provider value={renderLink}>
      <AriaNavigationTree
        {...props}
        className={composeRenderProps(props.className, (className) =>
          cn('relative flex max-w-full flex-col gap-0.5 overflow-auto rounded-lg border p-1 outline-none', className),
        )}
      >
        {children}
      </AriaNavigationTree>
    </RenderLinkContext.Provider>
  )
}

function NavItem(props: AriaNavigationTreeItemProps) {
  return (
    <AriaNavigationTreeItem
      style={({ level }) => ({
        marginInlineStart: `calc((${level} - 1) * calc(var(--spacing) * 6))`,
      })}
      className='group relative flex cursor-default items-center rounded-md text-foreground -outline-offset-2 select-none [-webkit-tap-highlight-color:transparent] hover:bg-accent/20 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50 data-current:bg-accent data-current:text-accent-foreground data-current:hover:bg-accent/80 dark:hover:bg-accent/40 data-current:dark:hover:bg-accent/90'
      {...props}
    />
  )
}

function NavContent(props: { children?: ReactNode }) {
  return (
    <AriaNavigationTreeItemContent>
      {({ level, hasChildItems, isExpanded }) => (
        <>
          {level > 1 && <div className='absolute -left-2 h-8.5 w-px shrink-0 bg-border' />}
          {props.children}
          {hasChildItems && (
            <Button
              slot='chevron'
              isDisabled={!hasChildItems}
              className='flex size-8 shrink-0 cursor-default items-center justify-center rounded-lg border-0 bg-transparent p-0 -outline-offset-2 [-webkit-tap-highlight-color:transparent]'
            >
              <IconChevronRight
                aria-hidden
                data-expanded={isExpanded ? '' : undefined}
                className='size-4 transition-transform duration-200 ease-in-out data-expanded:rotate-90'
              />
            </Button>
          )}
        </>
      )}
    </AriaNavigationTreeItemContent>
  )
}

function NavSection<T extends object>(props: NavigationTreeSectionProps<T> & { title?: string }) {
  return (
    <AriaNavigationTreeSection {...props} className={cn('flex flex-col gap-[inherit] not-first:mt-4', props.className)}>
      {props.title && (
        <AriaNavigationTreeHeader className='px-2 py-1 text-xs font-medium text-muted-foreground'>
          {props.title}
        </AriaNavigationTreeHeader>
      )}
      <Collection items={props.items}>{props.children}</Collection>
    </AriaNavigationTreeSection>
  )
}
export interface NavigationTreeItemLinkProps extends Omit<LinkProps, 'children'> {
  children?: ReactNode
}

function NavLink({ render: renderProp, ...props }: NavigationTreeItemLinkProps) {
  const contextRender = use(RenderLinkContext)
  return (
    <Link
      className={cn(
        "relative flex h-8 w-full cursor-pointer items-center gap-2 p-2 text-sm text-current no-underline outline-none group-[:not([data-href])]:cursor-default [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        props.className,
      )}
      data-slot='link'
      render={renderProp ?? contextRender}
      {...props}
    />
  )
}

Nav.Section = NavSection
Nav.Item = NavItem
Nav.Content = NavContent
Nav.Link = NavLink

export { Nav, NavContent, NavItem, NavSection, NavLink }
