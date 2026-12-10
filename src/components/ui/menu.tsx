'use client'
import { IconCheck, IconChevronRight } from '@tabler/icons-react'
import React from 'react'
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
  type MenuLoadMoreItemProps,
  MenuLoadMoreItem as AriaMenuLoadMoreItem,
} from 'react-aria-components/Menu'

import { Autocomplete } from './autocomplete'
import { dropdownItemStyles } from './list-box'
import { PopoverContent, type PopoverContentProps } from './popover'
import { SearchField } from './search-field'

interface MenuProps extends AriaMenuTriggerProps {
  placement?: PopoverContentProps['placement']
}

function Menu(props: MenuProps) {
  const [trigger, menu] = React.Children.toArray(props.children) as [React.ReactElement, React.ReactElement]
  return (
    <AriaMenu {...props}>
      {trigger}
      <PopoverContent placement={props.placement} data-slot='popover' className='min-w-37.5'>
        {menu}
      </PopoverContent>
    </AriaMenu>
  )
}

function MenuContent<T>(props: MenuContentProps<T> & { isSearchable?: boolean }) {
  return props.isSearchable ? (
    <Autocomplete>
      <SearchField
        className='sticky top-0 z-10 border-b backdrop-blur-md supports-[-moz-appearance:none]:bg-popover'
        aria-label='Search'
        placeholder='Search...'
        autoFocus
      />
      <AriaMenuContent
        renderEmptyState={() => 'No items found...'}
        {...props}
        className='overflow-auto p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)] empty:pb-2 empty:text-center empty:text-sm empty:text-muted-foreground'
      />
    </Autocomplete>
  ) : (
    <AriaMenuContent
      {...props}
      className='overflow-auto p-1 outline-hidden [clip-path:inset(0_0_0_0_round_.75rem)] empty:pb-2 empty:text-center empty:text-sm empty:text-muted-foreground'
    />
  )
}

function MenuItem(props: MenuItemProps & { shortcut?: string }) {
  const textValue =
    props.textValue ||
    (typeof props.children === 'string'
      ? props.children
      : Array.isArray(props.children)
        ? props.children.find((child): child is string => typeof child === 'string')
        : undefined)
  return (
    <AriaMenuItem textValue={textValue} {...props} className={dropdownItemStyles}>
      {composeRenderProps(props.children, (children, { selectionMode, isSelected, hasSubmenu }) => (
        <>
          <div className="grid text-left has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-1.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg:not([class*='size-'])]:size-4">
            {children}
          </div>
          <div className='ml-auto flex items-center gap-1.5'>
            {selectionMode !== 'none' && (
              <span className='flex w-4 items-center'>{isSelected && <IconCheck aria-hidden />}</span>
            )}
            {props.shortcut && <Keyboard className='text-xs text-muted-foreground'>{props.shortcut}</Keyboard>}
            {hasSubmenu && <IconChevronRight aria-hidden className='' />}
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
  items?: any
}

function MenuSection<T>(props: MenuSectionProps<T>) {
  return (
    <AriaMenuSection {...props} className="after:block after:h-1.25 after:content-[''] first:-mt-1.25">
      {props.title && (
        <Header className='sticky truncate bg-popover/60 px-1.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur-md supports-[-moz-appearance:none]:bg-popover'>
          {props.title}
        </Header>
      )}
      <Collection items={props.items}>{props.children}</Collection>
    </AriaMenuSection>
  )
}

function SubMenu(props: SubMenuProps) {
  const [trigger, menu] = React.Children.toArray(props.children) as [React.ReactElement, React.ReactElement]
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

Menu.Content = MenuContent
Menu.Item = MenuItem
Menu.Separator = MenuSeparator
Menu.Section = MenuSection
Menu.SubMenu = SubMenu
Menu.LoadMore = MenuLoadMoreItem

export { Menu, SubMenu, MenuContent, MenuItem, MenuSeparator, MenuSection, MenuLoadMoreItem }
