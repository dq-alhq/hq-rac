'use client'

import type { AutocompleteProps } from 'react-aria-components'

import { IconCheck, IconChevronRight } from '@tabler/icons-react'
import { cn } from 'cn'
import { Children, type ComponentProps, type ReactElement } from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Menu as AriaMenuContent,
  MenuItem as AriaMenuItem,
  type MenuProps as MenuContentProps,
  type MenuItemProps,
  MenuSection as AriaMenuSection,
  type MenuSectionProps as AriaMenuSectionProps,
  MenuTrigger as AriaMenu,
  SubmenuTrigger as AriaSubMenu,
  Separator,
  type SeparatorProps,
  Header,
  Collection,
  type SubmenuTriggerProps as SubMenuProps,
  type MenuTriggerProps as AriaMenuTriggerProps,
  Keyboard,
  type Selection,
  type MenuLoadMoreItemProps,
  MenuLoadMoreItem as AriaMenuLoadMoreItem,
} from 'react-aria-components/Menu'

import { Autocomplete } from './autocomplete'
import { SearchField } from './field'
import { dropdownItemStyles } from './list-box'
import { PopoverContent, type PopoverContentProps } from './popover'

interface MenuProps extends AriaMenuTriggerProps {
  placement?: PopoverContentProps['placement']
  className?: PopoverContentProps['className']
}

function Menu(props: MenuProps) {
  const [trigger, menu] = Children.toArray(props.children) as [ReactElement, ReactElement]
  return (
    <AriaMenu {...props}>
      {trigger}
      <PopoverContent placement={props.placement} data-slot='popover' className={cn('min-w-37.5', props.className)}>
        {menu}
      </PopoverContent>
    </AriaMenu>
  )
}

function MenuContent<T>(
  props: MenuContentProps<T> & Omit<AutocompleteProps, 'children'> & { isSearchable?: boolean; isPending?: boolean },
) {
  return props.isSearchable ? (
    <Autocomplete {...props}>
      <SearchField
        isPending={props.isPending}
        className='sticky top-0 z-10 rounded-t-lg border-b backdrop-blur-md supports-[-moz-appearance:none]:bg-popover'
        aria-label='Search'
        placeholder='Search...'
        autoFocus
      />
      <AriaMenuContent
        renderEmptyState={() => 'No items found...'}
        {...props}
        className={cn(
          'overflow-auto p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)] data-empty:pb-2 data-empty:text-center data-empty:text-sm data-empty:text-muted-foreground',
          props.className,
        )}
      />
    </Autocomplete>
  ) : (
    <AriaMenuContent
      {...props}
      className={cn(
        'overflow-auto p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)] data-empty:pb-2 data-empty:text-center data-empty:text-sm data-empty:text-muted-foreground',
        props.className,
      )}
    />
  )
}

function MenuItem(props: MenuItemProps & { shortcut?: string; variant?: 'default' | 'destructive' }) {
  const textValue =
    props.textValue ||
    (typeof props.children === 'string'
      ? props.children
      : Array.isArray(props.children)
        ? props.children.find((child): child is string => typeof child === 'string')
        : undefined)
  return (
    <AriaMenuItem
      data-variant={props.variant ?? 'default'}
      textValue={textValue}
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        cn(dropdownItemStyles(renderProps), className),
      )}
    >
      {composeRenderProps(props.children, (children, { selectionMode, isSelected, hasSubmenu }) => (
        <>
          <div className="grid text-left has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-1.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg:not([class*='size-'])]:size-4">
            {children}
          </div>
          <div className='ml-auto flex items-center gap-1.5'>
            {selectionMode !== 'none' && (
              <span className='flex w-4 items-center'>{isSelected && <IconCheck aria-hidden />}</span>
            )}
            {props.shortcut && (
              <Keyboard className='text-xs tracking-widest text-muted-foreground'>{props.shortcut}</Keyboard>
            )}
            {hasSubmenu && <IconChevronRight aria-hidden />}
          </div>
        </>
      ))}
    </AriaMenuItem>
  )
}

function MenuSeparator(props: SeparatorProps) {
  return <Separator {...props} className='-mx-1 my-1 h-px bg-border' />
}

interface MenuSectionProps<T> extends AriaMenuSectionProps<T> {
  title?: string
}

function MenuSection<T>(props: MenuSectionProps<T>) {
  return (
    <AriaMenuSection {...props} className='first:-mt-1.25'>
      {props.title && (
        <Header className='sticky truncate bg-popover/60 px-1.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur-md supports-[-moz-appearance:none]:bg-popover'>
          {props.title}
        </Header>
      )}
      <Collection items={props.items}>{props.children}</Collection>
    </AriaMenuSection>
  )
}

function MenuHeader(props: ComponentProps<typeof Header>) {
  return (
    <Header
      className={cn('px-1.5 py-1 text-xs font-medium text-muted-foreground', props.className)}
      data-slot='menu-header'
      {...props}
    />
  )
}

function SubMenu(props: SubMenuProps) {
  const [trigger, menu] = Children.toArray(props.children) as [ReactElement, ReactElement]
  return (
    <AriaSubMenu {...props}>
      {trigger}
      <PopoverContent data-slot='popover' offset={-2} crossOffset={-4}>
        {menu}
      </PopoverContent>
    </AriaSubMenu>
  )
}

function MenuLoadMoreItem(props: MenuLoadMoreItemProps) {
  return (
    <AriaMenuLoadMoreItem
      {...props}
      className='flex items-center justify-center gap-2 py-1 text-sm text-muted-foreground **:[svg]:size-4'
    />
  )
}

Menu.Header = MenuHeader
Menu.Content = MenuContent
Menu.Item = MenuItem
Menu.Separator = MenuSeparator
Menu.Section = MenuSection
Menu.SubMenu = SubMenu
Menu.LoadMore = MenuLoadMoreItem

export { Menu, SubMenu, MenuContent, MenuItem, MenuSeparator, MenuSection, MenuLoadMoreItem }
export type { Selection }
