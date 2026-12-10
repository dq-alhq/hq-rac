'use client'

import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Button,
  Collection,
  type GridListHeaderProps,
  type GridListItemProps,
  type GridListProps,
  type GridListSectionProps,
  GridList as AriaGridList,
  GridListHeader as AriaGridListHeader,
  GridListItem as AriaGridListItem,
  GridListSection as AriaGridListSection,
  type GridListLoadMoreItemProps,
  GridListLoadMoreItem as AriaGridListLoadMoreItem,
} from 'react-aria-components/GridList'
import { tv, twMerge } from 'tailwind-variants'

import { Checkbox } from './checkbox'
import { focusRing } from './utils'

const gridListStyles = tv({
  base: 'relative min-h-(--item-width) rounded-lg border bg-background p-2 text-foreground [--item-width:4rem] **:drop-target:min-h-(--item-width) **:drop-target:rounded-lg **:drop-target:bg-accent/20 **:drop-target:dark:bg-accent/30 **:drop-target:forced-colors:bg-[Highlight] **:drop-target:forced-colors:text-[HighlightText]',
  variants: {
    hideCheckbox: {
      true: '**:[[slot=selection]]:hidden',
    },
    isDropTarget: {
      true: 'border-accent bg-accent/20 dark:bg-accent/30 forced-colors:border-[Highlight]',
    },
    isEmpty: {
      true: 'flex items-center justify-center layout-grid:flex',
    },
    layout: {
      stack: 'flex flex-col overflow-y-auto data-empty:items-center',
      grid: 'grid grid-cols-[repeat(auto-fit,minmax(var(--item-width),1fr))] gap-2 overflow-auto data-empty:place-items-center',
    },
  },
})

function GridList<T>({
  className,
  title,
  ...props
}: Omit<GridListProps<T>, 'orientation'> & { title?: string; hideCheckbox?: boolean }) {
  return (
    <AriaGridList
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        gridListStyles({ ...renderProps, hideCheckbox: props.hideCheckbox, className }),
      )}
    >
      {title && <GridListHeader data-slot='title'>{title}</GridListHeader>}
      <Collection items={props.items}>{props.children}</Collection>
    </AriaGridList>
  )
}

export const gridItemStyles = tv({
  extend: focusRing,
  base: "group relative flex rounded-md text-sm transition duration-100 will-change-transform forced-color-adjust-none select-none **:contain-content [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 **:[img]:aspect-square **:[img]:rounded-lg **:[img]:object-cover **:[span:not([slot=description])]:line-clamp-2",
  variants: {
    isSelected: {
      false: 'dark:hover:bg-accent-40 text-foreground -outline-offset-2 hover:bg-accent/20',
      true: 'bg-accent/20 -outline-offset-4 hover:bg-accent/30 dark:bg-accent/40 dark:hover:bg-accent/50 forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:outline-[HighlightText]',
    },
    isTextOnly: {
      true: 'flex-row items-center gap-2 px-3 py-2 in-layout-stack:[&:has(+[data-selected])]:rounded-b-none in-layout-stack:[[data-selected]+*]:rounded-t-none',
      false:
        'flex-col items-start gap-1 p-2 pressed:scale-[.98] **:[[slot=selection]]:absolute **:[[slot=selection]]:top-2.5 **:[[slot=selection]]:left-2.5 **:[[slot=selection]]:z-10 **:[[slot=selection]]:size-4',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:text-[GrayText]',
    },
  },
})

function GridListItem(props: GridListItemProps) {
  const textValue =
    props.textValue ||
    (typeof props.children === 'string'
      ? props.children
      : Array.isArray(props.children)
        ? props.children.find((child): child is string => typeof child === 'string')
        : undefined)
  return (
    <AriaGridListItem
      textValue={textValue}
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        gridItemStyles({
          ...renderProps,
          isTextOnly: textValue === props.children,
          className,
        }),
      )}
    >
      {(values) => (
        <>
          {values.selectionMode !== 'none' && (
            <Checkbox
              className='**:[[slot=box]]:backdrop-blur not-selected:**:[[slot=box]]:bg-background/50'
              slot='selection'
            />
          )}
          {values.allowsDragging && <Button className='sr-only' slot='drag' />}
          {props.children}
        </>
      )}
    </AriaGridListItem>
  )
}

function GridListSection<T>({ title, ...props }: GridListSectionProps<T> & { title?: string }) {
  return (
    <AriaGridListSection data-slot='grid-list-section' {...props}>
      {title && <GridListHeader data-slot='title'>{title}</GridListHeader>}
      <Collection {...props} />
    </AriaGridListSection>
  )
}

function GridListHeader(props: GridListHeaderProps) {
  return (
    <AriaGridListHeader
      {...props}
      className={twMerge(
        'z-10 -mx-2 -mt-2 mb-2 border-b bg-background/10 px-4 py-1 text-sm font-semibold text-foreground backdrop-blur-md',
        props.className,
      )}
    />
  )
}

function GridListLoadMoreItem(props: GridListLoadMoreItemProps) {
  return (
    <AriaGridListLoadMoreItem
      {...props}
      className='flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground **:[svg]:size-4'
    />
  )
}

GridList.Item = GridListItem
GridList.Section = GridListSection
GridList.Header = GridListHeader
GridList.LoadMore = GridListLoadMoreItem

export { GridList, GridListHeader, GridListItem, GridListSection, GridListLoadMoreItem }
