'use client'

import { IconChevronRight } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components'
import {
  Tree as AriaTree,
  TreeItem as AriaTreeItem,
  TreeItemContent as AriaTreeItemContent,
  Button,
  type TreeItemProps as AriaTreeItemProps,
  type TreeProps,
  type Selection,
} from 'react-aria-components/Tree'

import { Checkbox } from './checkbox'

function Tree<T>({ children, ...props }: TreeProps<T>) {
  return (
    <AriaTree
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          className,
          "relative max-w-full overflow-auto rounded-lg border [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        ),
      )}
    >
      {children}
    </AriaTree>
  )
}

const itemStyles = cva(
  'group relative flex cursor-default gap-1 border-t border-transparent px-3 py-1 text-sm text-foreground -outline-offset-2 select-none first:rounded-t-lg first:border-t-0 last:rounded-b-lg focus-visible:ring-2 focus-visible:ring-ring/50',
  {
    variants: {
      isDropTarget: {
        true: 'z-20 border-y-ring',
      },
      isSelected: {
        false: 'pressed:bg-accent/50 hover:bg-muted',
        true: 'z-20 border-y-ring bg-accent/20 hover:bg-accent/30 dark:bg-accent/40 dark:hover:bg-accent/50',
      },
      isDisabled: {
        true: 'z-10 opacity-50 forced-colors:text-[GrayText]',
      },
    },
  },
)

export interface TreeItemProps extends Partial<AriaTreeItemProps> {
  title: string
}

function TreeItem(props: TreeItemProps) {
  return (
    <AriaTreeItem
      className={composeRenderProps(props.className, (className, renderProps) =>
        cn(itemStyles({ ...renderProps }), className),
      )}
      textValue={props.title}
      {...props}
    >
      <AriaTreeItemContent {...props}>
        {({ selectionMode, selectionBehavior, hasChildItems, isExpanded }) => (
          <div className={`flex items-center gap-1`}>
            <div className='w-[calc(calc(var(--tree-item-level)-1)*(--spacing(5.5)))] shrink-0' />
            {selectionMode !== 'none' && selectionBehavior === 'toggle' && (
              <Checkbox slot='selection' className='mr-0.5' />
            )}
            {hasChildItems && (
              <Button
                slot='chevron'
                className='flex shrink-0 cursor-default items-center justify-center rounded-lg border-0 bg-transparent p-0 text-start [-webkit-tap-highlight-color:transparent] disabled:opacity-50'
              >
                <IconChevronRight
                  data-expanded={isExpanded}
                  aria-hidden
                  className='text-muted-foreground transition-transform duration-200 ease-in-out data-expanded:rotate-90'
                />
              </Button>
            )}
            {props.title}
          </div>
        )}
      </AriaTreeItemContent>
      {props.children}
    </AriaTreeItem>
  )
}

Tree.Item = TreeItem

export { Tree, TreeItem }
export type { Selection }
