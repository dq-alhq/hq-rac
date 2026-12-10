'use client'
import type { TagProps } from 'react-aria-components'

import { IconX } from '@tabler/icons-react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Tag as AriaTag,
  TagGroup as AriaTagGroup,
  type TagGroupProps as AriaTagGroupProps,
  Button,
  TagList,
  type TagListProps,
  Text,
} from 'react-aria-components/TagGroup'
import { twMerge } from 'tailwind-variants'
import { tv } from 'tailwind-variants'

import { Description, Label } from './field'
import { focusRing } from './utils'

const tagStyles = tv({
  extend: focusRing,
  base: 'flex cursor-default flex-wrap items-center gap-1 gap-x-1.5 rounded-sm px-2 py-0.5 text-xs transition [-webkit-tap-highlight-color:transparent] *:[svg]:size-3 *:[svg]:shrink-0',
  variants: {
    allowsRemoving: {
      true: 'pr-0.5',
    },
    isSelected: {
      false: 'bg-secondary text-secondary-foreground',
      true: 'bg-accent text-accent-foreground forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:text-[GrayText]',
    },
  },
})

export interface TagGroupProps<T>
  extends Omit<AriaTagGroupProps, 'children'>, Pick<TagListProps<T>, 'items' | 'children' | 'renderEmptyState'> {
  label?: string
  description?: string
  errorMessage?: string
}

export function TagGroup<T>({
  label,
  description,
  errorMessage,
  items,
  children,
  renderEmptyState,
  ...props
}: TagGroupProps<T>) {
  return (
    <AriaTagGroup {...props} className={twMerge('flex flex-col gap-1', props.className)}>
      {label && <Label>{label}</Label>}
      <TagList items={items} renderEmptyState={renderEmptyState} className='flex flex-wrap gap-1'>
        {children}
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

export function Tag({ children, ...props }: TagProps) {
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
