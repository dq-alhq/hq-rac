'use client'

import { IconCheck } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  ListBoxSection,
  Header,
  Collection,
  type ListBoxProps as AriaListBoxProps,
  type ListBoxItemProps,
  type ListBoxSectionProps,
  ListBoxLoadMoreItem as AriaListBoxLoadMoreItem,
  type ListBoxLoadMoreItemProps,
} from 'react-aria-components/ListBox'

interface ListBoxProps<T> extends Omit<AriaListBoxProps<T>, 'layout' | 'orientation'> {}

function ListBox<T>({ children, ...props }: ListBoxProps<T>) {
  return (
    <AriaListBox
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'overflow-auto rounded-lg border border-border bg-background p-1 font-sans outline-0 data-drop-target:bg-accent/20 **:data-drop-target:h-6 **:data-drop-target:rounded-lg **:data-drop-target:bg-accent/20 data-empty:flex data-empty:items-center data-empty:justify-center data-empty:py-4 data-empty:text-center data-drop-target:forced-colors:bg-[Highlight] data-drop-target:forced-colors:text-[HighlightText]',
          className,
        ),
      )}
    >
      {children}
    </AriaListBox>
  )
}

export const itemStyles = cva(
  "group relative flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm transition duration-100 will-change-transform forced-color-adjust-none select-none **:contain-content focus-visible:ring-2 focus-visible:ring-ring/50 has-[[slot=label]+[slot=description]]:flex-col has-[[slot=label]+[slot=description]]:items-start has-[[slot=label]+[slot=description]]:gap-0.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      isSelected: {
        false:
          'dark:hover:bg-accent-40 text-foreground -outline-offset-2 hover:bg-accent/20 **:[[slot=selection]]:hidden forced-colors:**:[[slot=selection]]:hidden',
        true: 'bg-accent text-accent-foreground -outline-offset-4 outline-white **:text-accent-foreground hover:bg-accent/80 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:outline-[HighlightText] [&+[data-selected]]:rounded-t-none [&:has(+[data-selected])]:rounded-b-none **:[[slot=selection]]:block',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:text-[GrayText]',
      },
    },
  },
)

function ListBoxItem(props: ListBoxItemProps) {
  const textValue =
    props.textValue ||
    (typeof props.children === 'string'
      ? props.children
      : Array.isArray(props.children)
        ? props.children.find((child): child is string => typeof child === 'string')
        : undefined)
  return (
    <AriaListBoxItem {...props} textValue={textValue} className={itemStyles}>
      {composeRenderProps(props.children, (children) => (
        <>
          {children}
          <IconCheck className='absolute right-2' slot='selection' />
        </>
      ))}
    </AriaListBoxItem>
  )
}

export const dropdownItemStyles = cva(
  [
    'group relative flex w-full items-center gap-4 rounded-md px-1.5 py-1 text-sm outline-hidden forced-color-adjust-none select-none [-webkit-tap-highlight-color:transparent]',
    "**:contain-content [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [[href]]:cursor-pointer",
    'data-[variant=destructive]:text-destructive data-[variant=destructive]:hover:bg-destructive/20 data-[variant=destructive]:forced-colors:bg-[Highlight] data-[variant=destructive]:forced-colors:text-[HighlightText]',
  ],
  {
    variants: {
      isDisabled: {
        true: 'opacity-50 forced-colors:text-[GrayText]',
      },
      isPressed: {
        true: 'bg-accent text-accent-foreground forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] **:[.text-muted-foreground]:text-accent-foreground/80',
      },
      isFocused: {
        true: 'bg-accent text-accent-foreground forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] **:[.text-muted-foreground]:text-accent-foreground/80',
      },
      isOpen: {
        true: 'bg-accent text-accent-foreground forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] **:[.text-muted-foreground]:text-accent-foreground/80',
      },
    },
  },
)

function DropdownItem(props: ListBoxItemProps) {
  const textValue =
    props.textValue ||
    (typeof props.children === 'string'
      ? props.children
      : Array.isArray(props.children)
        ? props.children.find((child): child is string => typeof child === 'string')
        : undefined)

  return (
    <AriaListBoxItem {...props} textValue={textValue} className={dropdownItemStyles}>
      {composeRenderProps(props.children, (children, { isSelected }) => (
        <>
          <span className='flex flex-1 items-center gap-1.5 truncate'>{children}</span>
          {isSelected && <IconCheck />}
        </>
      ))}
    </AriaListBoxItem>
  )
}

export interface DropdownSectionProps<T> extends ListBoxSectionProps<T> {
  title?: string
  items?: any
}

function DropdownSection<T>(props: DropdownSectionProps<T>) {
  return (
    <ListBoxSection
      className={cn("after:block after:h-1.25 after:content-[''] first:-mt-1.25 last:after:hidden", props.className)}
      {...props}
    >
      <Header className='sticky -top-1.25 z-10 -mx-1 -mt-px truncate border-y border-y-border px-4 py-1 text-sm font-semibold text-muted-foreground backdrop-blur-md supports-[-moz-appearance:none]:bg-background/60 [&+*]:mt-1'>
        {props.title}
      </Header>
      <Collection items={props.items}>{props.children}</Collection>
    </ListBoxSection>
  )
}

function ListBoxLoadMoreItem(props: ListBoxLoadMoreItemProps) {
  return (
    <AriaListBoxLoadMoreItem
      {...props}
      className='flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground **:[svg]:size-4'
    />
  )
}

ListBox.Item = ListBoxItem
ListBox.Section = DropdownSection
ListBox.LoadMore = ListBoxLoadMoreItem

export { ListBox, ListBoxItem, DropdownItem, DropdownSection, ListBoxLoadMoreItem }
