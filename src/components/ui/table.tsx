'use client'
import { IconArrowUp, IconChevronRight, IconGripHorizontal } from '@tabler/icons-react'
import { createContext, use } from 'react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { Group } from 'react-aria-components/Group'
import {
  Cell as AriaCell,
  Column as AriaColumn,
  Row as AriaRow,
  Table as AriaTable,
  TableHeader as AriaTableHeader,
  TableBody as AriaTableBody,
  Button,
  type CellProps,
  Collection,
  type ColumnProps,
  ResizableTableContainer,
  type RowProps,
  type TableHeaderProps,
  type TableProps as AriaTableProps,
  useTableOptions,
  type TableBodyProps,
  TableFooter as AriaTableFooter,
  type TableFooterProps,
  ColumnResizer,
} from 'react-aria-components/Table'
import { tv, twMerge } from 'tailwind-variants'

import { Checkbox } from './checkbox'
import { cx, focusRing } from './utils'

interface TableProps extends Omit<AriaTableProps, 'className'> {
  className?: string
  allowResize?: boolean
}

const TableContext = createContext<TableProps>({
  allowResize: false,
})

const useTableContext = () => use(TableContext)

function Table(props: TableProps) {
  return (
    <TableContext.Provider value={{ allowResize: props.allowResize }}>
      {props.allowResize ? (
        <ResizableTableContainer
          onScroll={props.onScroll}
          className={twMerge(
            'relative box-border max-h-80 w-full overflow-auto rounded-lg border border-border',
            props.className,
          )}
        >
          <AriaTable
            {...props}
            className='box-border max-h-[inherit] w-full overflow-auto has-[>[data-empty]]:h-full'
          />
        </ResizableTableContainer>
      ) : (
        <div
          className={twMerge(
            'relative box-border max-h-80 w-full overflow-auto rounded-lg border border-border',
            props.className,
          )}
        >
          <AriaTable
            {...props}
            className='box-border max-h-[inherit] w-full overflow-auto rounded-lg has-[>[data-empty]]:h-full'
          />
        </div>
      )}
    </TableContext.Provider>
  )
}

const columnStyles = tv({
  extend: focusRing,
  base: 'box-border flex flex-1 items-center gap-1 overflow-hidden px-2',
})

const resizerStyles = tv({
  extend: focusRing,
  base: 'box-content h-8 w-px cursor-col-resize bg-border bg-clip-content px-2 forced-colors:bg-[ButtonBorder] resizing:bg-accent forced-colors:resizing:bg-[Highlight]',
})

function Column(props: ColumnProps) {
  const context = useTableContext()
  return (
    <AriaColumn
      {...props}
      className={cx(
        props.className,
        'box-border cursor-default text-start text-sm font-semibold focus-within:z-20 last:**:data-[slot=resizer]:hidden [&:hover]:z-20',
      )}
    >
      {composeRenderProps(props.children, (children, { allowsSorting, sortDirection }) => (
        <div className='flex items-center'>
          <Group role='presentation' tabIndex={-1} className={columnStyles}>
            <span className='truncate'>{children}</span>
            {allowsSorting && (
              <span
                className={`flex size-4 items-center justify-center transition ${
                  sortDirection === 'descending' ? 'rotate-180' : ''
                }`}
              >
                {sortDirection && <IconArrowUp aria-hidden className='size-4 forced-colors:text-[ButtonText]' />}
              </span>
            )}
          </Group>
          {!props.width && context.allowResize && <ColumnResizer data-slot='resizer' className={resizerStyles} />}
        </div>
      ))}
    </AriaColumn>
  )
}

function TableHeader<T>(props: TableHeaderProps<T>) {
  const { selectionBehavior, selectionMode, allowsDragging } = useTableOptions()

  return (
    <AriaTableHeader
      {...props}
      className={cx(
        props.className,
        'sticky top-0 z-10 rounded-t-lg bg-muted/60 backdrop-blur-md supports-[-moz-appearance:none]:bg-muted forced-colors:bg-[Canvas]',
      )}
    >
      {allowsDragging && <Column />}
      {selectionBehavior === 'toggle' && (
        <AriaColumn width={36} minWidth={36} className='box-border cursor-default p-2 text-start text-sm font-semibold'>
          {selectionMode === 'multiple' && <Checkbox slot='selection' />}
        </AriaColumn>
      )}
      <Collection items={props.columns}>{props.children}</Collection>
    </AriaTableHeader>
  )
}

function TableBody<T>(props: TableBodyProps<T>) {
  return <AriaTableBody {...props} className='empty:text-center empty:text-sm empty:italic' />
}

function TableFooter<T>(props: TableFooterProps<T>) {
  return <AriaTableFooter {...props} className='bg-muted font-bold' />
}

const rowStyles = tv({
  extend: focusRing,
  base: 'group/row relative cursor-default text-sm text-foreground -outline-offset-2 select-none last:rounded-b-lg hover:bg-muted disabled:opacity-50 pressed:bg-muted selected:bg-accent/10 selected:hover:bg-accent/20 selected:pressed:bg-accent/20',
})

const dragButtonStyles =
  "[&[draggable=true]]:cursor-grab [&[draggable=true]]:pressed:cursor-grabbing [&[draggable=true]]:[-webkit-user-drag:element] [&[draggable=true]]:[@media_not_((hover:hover)_and_(pointer:fine))]:before:content-[''] [&[draggable=true]]:[@media_not_((hover:hover)_and_(pointer:fine))]:before:absolute [&[draggable=true]]:[@media_not_((hover:hover)_and_(pointer:fine))]:before:inset-0"

function Row<T>({ id, columns, children, ...otherProps }: RowProps<T>) {
  const { selectionBehavior, allowsDragging } = useTableOptions()

  return (
    <AriaRow id={id} {...otherProps} className={rowStyles}>
      {allowsDragging && (
        <Cell>
          <Button slot='drag' className={dragButtonStyles}>
            <IconGripHorizontal aria-hidden className='size-4 text-muted-foreground forced-colors:text-[ButtonText]' />
          </Button>
        </Cell>
      )}
      {selectionBehavior === 'toggle' && (
        <Cell>
          <Checkbox slot='selection' />
        </Cell>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaRow>
  )
}

const cellStyles = tv({
  extend: focusRing,
  base: 'relative box-border truncate border-b p-2 -outline-offset-2 [-webkit-tap-highlight-color:transparent] group-last/row:border-b-0 group-selected/row:border-accent/20 group-last/row:first:rounded-bl-lg group-last/row:last:rounded-br-lg [:is(:has(+[data-selected])_*)]:border-accent/20',
})

const expandButton = tv({
  extend: focusRing,
  base: 'shrink-0 cursor-default border-0 bg-transparent p-0 pr-1 align-middle [-webkit-tap-highlight-color:transparent]',
  variants: {
    isDisabled: {
      true: 'opacity-50 forced-colors:text-[GrayText]',
    },
  },
})

const chevron = tv({
  base: 'size-4.5 text-muted-foreground transition-transform duration-200 ease-in-out',
  variants: {
    isExpanded: {
      true: 'rotate-90 transform',
    },
    isDisabled: {
      true: 'opacity-50 forced-colors:text-[GrayText]',
    },
  },
})

function Cell(props: CellProps) {
  return (
    <AriaCell
      {...props}
      className={cellStyles}
      style={({ hasChildItems, isTreeColumn, level }) => ({
        paddingInlineStart: isTreeColumn ? 4 + (hasChildItems ? 0 : 20) + (level - 1) * 16 : undefined,
      })}
    >
      {composeRenderProps(props.children, (children, { hasChildItems, isTreeColumn, isExpanded, isDisabled }) => (
        <>
          {hasChildItems && isTreeColumn && (
            <Button slot='chevron' className={expandButton({ isDisabled })}>
              <IconChevronRight aria-hidden className={chevron({ isExpanded, isDisabled })} />
            </Button>
          )}
          {children}
        </>
      ))}
    </AriaCell>
  )
}

Table.Header = TableHeader
Table.Body = TableBody
Table.Footer = TableFooter
Table.Row = Row
Table.Cell = Cell
Table.Column = Column
Table.Head = Column

export { Table, Column, TableHeader, TableBody, TableFooter, Row, Cell }
