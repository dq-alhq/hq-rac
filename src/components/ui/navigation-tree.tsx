'use client'
import { IconChevronRight } from '@tabler/icons-react'
import React from 'react'
import {
  Button,
  Link,
  type LinkProps,
  NavigationTree as AriaNavigationTree,
  NavigationTreeHeader as AriaNavigationTreeHeader,
  type NavigationTreeHeaderProps,
  NavigationTreeItem as AriaNavigationTreeItem,
  NavigationTreeItemContent as AriaNavigationTreeItemContent,
  type NavigationTreeItemProps as AriaNavigationTreeItemProps,
  type NavigationTreeProps,
  NavigationTreeSection as AriaNavigationTreeSection,
  type NavigationTreeSectionProps,
} from 'react-aria-components/NavigationTree'
import { tv } from 'tailwind-variants'

import { cx, focusRing } from './utils'
export function NavigationTree<T>({
  renderLink,
  children,
  ...props
}: NavigationTreeProps<T> & { renderLink?: LinkProps['render'] }) {
  return (
    <RenderLinkContext.Provider value={renderLink}>
      <AriaNavigationTree
        {...props}
        className={cx(
          props.className,
          'relative flex max-h-72 w-56 max-w-full flex-col gap-0.5 overflow-auto rounded-lg border border-neutral-200 bg-white p-1 outline-none dark:border-neutral-700 dark:bg-neutral-900',
        )}
      >
        {children}
      </AriaNavigationTree>
    </RenderLinkContext.Provider>
  )
}

// The focus ring lives on the row (not the link) so it spans the whole item. Hover/current/ancestor
// state is surfaced as a leading-edge indicator (see indicatorStyles) rather than a full-row
// background. The row is a `group` so the indicator can react to the row's data-* attributes. isFocusVisible
// comes from the render props; RAC's isFocusVisible already follows the link (it is not true when
// another child, e.g. a button, is focused).
const itemStyles = tv({
  extend: focusRing,
  base: 'group relative flex cursor-default items-center rounded-md font-sans text-neutral-800 -outline-offset-2 select-none [-webkit-tap-highlight-color:transparent] dark:text-neutral-200',
  variants: {
    isDisabled: {
      true: 'text-neutral-300 dark:text-neutral-600 forced-colors:text-[GrayText]',
    },
  },
})

const linkStyles = tv({
  base:
    'relative flex min-w-0 flex-1 cursor-pointer items-center gap-2 px-2 py-1.5 text-sm text-current no-underline outline-none ' +
    // A row without an href renders its label as a non-interactive span, so it should not look clickable.
    'group-[:not([data-href])]:cursor-default',
  variants: {
    isDisabled: {
      true: 'cursor-default',
    },
  },
})

// The leading-edge indicator is a real, presentational element (aria-hidden). Its variant is chosen in
// JS (see NavigationTreeItemContent) and surfaced as a single `data-indicator` attribute, so the styles
// stay flat and precedence lives in one place instead of relying on CSS specificity:
//   - current (blue pill): the selected row. Because the variant is picked in JS, it keeps this color
//     even while hovered.
//   - ancestor (neutral dot): a collapsed ancestor of the current route.
//   - hover (neutral pill): any actionable row on hover.
const indicatorStyles = tv({
  base:
    'absolute start-0.5 top-1/2 h-[1lh] w-0.5 -translate-y-1/2 rounded-full forced-color-adjust-none ' +
    // Only real link rows (the group row has data-href) get the hover pill.
    'group-[[data-href]]:data-[indicator=hover]:bg-neutral-400 dark:group-[[data-href]]:data-[indicator=hover]:bg-neutral-500 ' +
    'data-[indicator=current]:bg-blue-600 dark:data-[indicator=current]:bg-blue-400 ' +
    'data-[indicator=ancestor]:h-1 data-[indicator=ancestor]:w-1 data-[indicator=ancestor]:bg-neutral-400 dark:data-[indicator=ancestor]:bg-neutral-500 ' +
    // In forced-colors mode authored backgrounds are dropped, so render any visible state as Highlight.
    'forced-colors:data-[indicator]:bg-[Highlight]',
})

const expandButton = tv({
  extend: focusRing,
  base: 'flex h-6 w-6 shrink-0 cursor-default items-center justify-center rounded-md border-0 bg-transparent p-0 -outline-offset-2 [-webkit-tap-highlight-color:transparent]',
})

const chevron = tv({
  base: 'h-4 w-4 text-neutral-500 transition-transform duration-200 ease-in-out dark:text-neutral-400',
  variants: {
    isExpanded: {
      true: 'rotate-90',
    },
  },
})

const NavTreeLinkContext = React.createContext<{
  indicator: 'current' | 'ancestor' | undefined
}>({ indicator: undefined })

const RenderLinkContext = React.createContext<LinkProps['render'] | undefined>(undefined)

export function NavigationTreeItemContent(props: { children?: React.ReactNode }) {
  return (
    <AriaNavigationTreeItemContent>
      {({ level, hasChildItems, isExpanded, isCurrent, isCurrentAncestor }) => {
        let indicator: 'current' | 'ancestor' | undefined
        if (isCurrent) {
          indicator = 'current'
        } else if (isCurrentAncestor && !isExpanded) {
          indicator = 'ancestor'
        }
        return (
          <>
            {level > 1 && (
              <div className='shrink-0' style={{ width: `calc((${level} - 1) * calc(var(--spacing) * 4))` }} />
            )}
            <NavTreeLinkContext.Provider value={{ indicator }}>{props.children}</NavTreeLinkContext.Provider>
            <Button
              slot='chevron'
              isDisabled={!hasChildItems}
              className={({ isFocusVisible }) =>
                expandButton({ isFocusVisible, className: hasChildItems ? undefined : 'invisible' })
              }
            >
              <IconChevronRight aria-hidden className={chevron({ isExpanded })} />
            </Button>
          </>
        )
      }}
    </AriaNavigationTreeItemContent>
  )
}

export function NavigationTreeItem(props: AriaNavigationTreeItemProps) {
  return <AriaNavigationTreeItem className={itemStyles} {...props} />
}

export function NavigationTreeSection<T extends object>(props: NavigationTreeSectionProps<T>) {
  return <AriaNavigationTreeSection {...props} className='not-first:mt-4' />
}

export function NavigationTreeHeader(props: NavigationTreeHeaderProps) {
  return (
    <AriaNavigationTreeHeader
      {...props}
      className='px-2 py-1 text-sm font-semibold text-neutral-700 dark:text-neutral-300'
    />
  )
}

export interface NavigationTreeItemLinkProps extends Omit<LinkProps, 'children'> {
  children?: React.ReactNode
}

export function NavigationTreeItemLink({ render: renderProp, ...props }: NavigationTreeItemLinkProps) {
  let { indicator } = React.useContext(NavTreeLinkContext)
  let contextRender = React.useContext(RenderLinkContext)
  return (
    <Link render={renderProp ?? contextRender} {...props} className={({ isDisabled }) => linkStyles({ isDisabled })}>
      {({ isHovered }) => (
        <>
          <span
            aria-hidden
            data-indicator={indicator ?? (isHovered ? 'hover' : undefined)}
            className={indicatorStyles()}
          />
          {props.children}
        </>
      )}
    </Link>
  )
}
