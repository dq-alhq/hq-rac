'use client'

import { IconX } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Tag as AriaTag,
  TagGroup as AriaTagGroup,
  type TagGroupProps as AriaTagGroupProps,
  Button,
  TagList,
  type TagListProps,
  Text,
  type TagProps,
} from 'react-aria-components/TagGroup'

import { Description, Label } from './field'

const tagStyles = cva(
  'flex cursor-default flex-wrap items-center gap-1 gap-x-1.5 rounded-sm border px-2 py-0.5 text-xs transition [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/50 *:[svg]:size-3 *:[svg]:shrink-0',
  {
    variants: {
      isHovered: {
        true: 'ring-1 ring-ring/50',
      },
      allowsRemoving: {
        true: 'pr-0.5',
      },
      isSelected: {
        false: 'border-border bg-background text-secondary-foreground',
        true: 'border-accent bg-accent text-accent-foreground forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]',
      },
      isDisabled: {
        true: 'opacity-50 forced-colors:text-[GrayText]',
      },
    },
  },
)

export interface TagGroupProps<T>
  extends Omit<AriaTagGroupProps, 'children'>, Pick<TagListProps<T>, 'items' | 'children' | 'renderEmptyState'> {
  label?: string
  description?: string
  errorMessage?: string
}

function TagGroup<T>({ label, description, errorMessage, items, renderEmptyState, ...props }: TagGroupProps<T>) {
  return (
    <AriaTagGroup {...props} className={cn('flex flex-col gap-1', props.className)}>
      {label && <Label>{label}</Label>}
      <TagList items={items} renderEmptyState={renderEmptyState} className='flex flex-wrap gap-1'>
        {props.children}
      </TagList>
      {description && <Description>{description}</Description>}
      {errorMessage && (
        <Text slot='errorMessage' className='text-sm text-destructive'>
          {errorMessage}
        </Text>
      )}
    </AriaTagGroup>
  )
}

function Tag({ children, ...props }: TagProps) {
  const textValue = typeof children === 'string' ? children : undefined
  return (
    <AriaTag
      textValue={textValue}
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        tagStyles({ ...renderProps, className }),
      )}
    >
      {composeRenderProps(children, (children, { allowsRemoving }) => (
        <>
          {children}
          {allowsRemoving && (
            <Button
              slot='remove'
              className='z-50 flex items-center justify-center rounded-sm p-0.5 transition-colors hover:bg-destructive/10 focus-visible:outline-destructive/80 dark:hover:bg-destructive/30'
              aria-label='Remove'
            >
              <IconX aria-hidden className='size-2.75' />
            </Button>
          )}
        </>
      ))}
    </AriaTag>
  )
}

TagGroup.Item = Tag
Tag.Group = TagGroup

export { TagGroup, Tag }
