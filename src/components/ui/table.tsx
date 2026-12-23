'use client'

import { IconArrowUp, IconChevronRight, IconGripHorizontal } from '@tabler/icons-react'
import { cn } from 'cn'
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
  type TableLoadMoreItemProps,
  TableLoadMoreItem as AriaTableLoadMoreItem,
  type Selection,
} from 'react-aria-components/Table'

import { Checkbox } from './checkbox'

interface TableProps extends Omit<AriaTableProps, 'className'> {
  className?: string
  allowResize?: boolean
}

const TableContext = createContext<TableProps>({
  allowResize: false,
})

const useTableContext = () => use(TableContext)

function Table({ className, ...props }: TableProps) {
  return (
    <TableContext.Provider value={{ allowResize: props.allowResize }}>
      {props.allowResize ? (
        <ResizableTableContainer
          onScroll={props.onScroll}
          className={cn('relative box-border max-h-80 w-full overflow-auto rounded-lg border border-border', className)}
        >
          <AriaTable
            {...props}
            className='box-border max-h-[inherit] w-full overflow-auto has-[>[data-empty]]:h-full'
          />
        </ResizableTableContainer>
      ) : (
        <div
          className={cn('relative box-border max-h-80 w-full overflow-auto rounded-lg border border-border', className)}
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

function Column(props: ColumnProps) {
  const context = useTableContext()
  return (
    <AriaColumn
      {...props}
      className={cn(
        'box-border cursor-default text-start text-sm font-semibold focus-within:z-20 [&:hover]:z-20',
        props.className,
      )}
    >
      {composeRenderProps(props.children, (children, { allowsSorting, sortDirection }) => (
        <div className='flex items-center'>
          <Group
            role='presentation'
            tabIndex={-1}
            className='box-border flex flex-1 items-center gap-1 overflow-hidden px-2'
          >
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
          {!props.width && context.allowResize && (
            <ColumnResizer
              data-slot='resizer'
              className='box-content h-8 w-px cursor-col-resize bg-border bg-clip-content px-2 data-resizing:bg-accent forced-colors:bg-[ButtonBorder] forced-colors:data-resizing:bg-[Highlight]'
            />
          )}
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
      className={cn(
        'sticky top-0 z-10 h-8 rounded-t-lg border-b bg-muted/50 backdrop-blur-md supports-[-moz-appearance:none]:bg-muted forced-colors:bg-[Canvas]',
        props.className,
      )}
    >
      {allowsDragging && <AriaColumn />}
      {selectionBehavior === 'toggle' && (
        <AriaColumn className='box-border max-w-10 cursor-default px-2 text-start text-sm font-semibold'>
          {selectionMode === 'multiple' && <Checkbox slot='selection' />}
        </AriaColumn>
      )}
      <Collection items={props.columns}>{props.children}</Collection>
    </AriaTableHeader>
  )
}

function TableBody<T>(props: TableBodyProps<T>) {
  return (
    <AriaTableBody
      {...props}
      className={cn(
        '**:data-drop-target:h-4 **:data-drop-target:rounded **:data-drop-target:outline-2 **:data-drop-target:-outline-offset-2 data-empty:text-center data-empty:text-sm data-empty:italic',
        props.className,
      )}
    />
  )
}

function TableFooter<T>(props: TableFooterProps<T>) {
  return <AriaTableFooter {...props} className={cn('bg-muted font-bold', props.className)} />
}

function Row<T>({ id, columns, children, className, ...otherProps }: RowProps<T>) {
  const { selectionBehavior, allowsDragging } = useTableOptions()

  return (
    <AriaRow
      id={id}
      {...otherProps}
      className={cn(
        'group/row relative cursor-default text-sm text-foreground -outline-offset-2 select-none last:rounded-b-lg hover:bg-muted disabled:opacity-50 data-href:cursor-pointer data-href:hover:text-accent data-pressed:bg-muted data-selected:bg-accent/10 data-selected:hover:bg-accent/20 data-selected:data-pressed:bg-accent/20',
        className,
      )}
    >
      {allowsDragging && (
        <AriaCell className='border-b px-2 group-last/row:border-b-0 group-data-selected/row:border-accent/20 group-last/row:first:rounded-bl-lg group-last/row:last:rounded-br-lg'>
          <Button
            slot='drag'
            className="[[draggable=true]]:cursor-grab [[draggable=true]]:[-webkit-user-drag:element] [[draggable=true]]:not-[@media_((hover:hover)_and_(pointer:fine))]:before:absolute [[draggable=true]]:not-[@media_((hover:hover)_and_(pointer:fine))]:before:inset-0 [[draggable=true]]:not-[@media_((hover:hover)_and_(pointer:fine))]:before:content-[''] [[draggable=true]]:data-pressed:cursor-grabbing"
          >
            <IconGripHorizontal aria-hidden className='size-4 text-muted-foreground forced-colors:text-[ButtonText]' />
          </Button>
        </AriaCell>
      )}
      {selectionBehavior === 'toggle' && (
        <AriaCell className='border-b px-2 group-last/row:border-b-0 group-data-selected/row:border-accent/20 group-last/row:first:rounded-bl-lg group-last/row:last:rounded-br-lg'>
          <Checkbox slot='selection' />
        </AriaCell>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaRow>
  )
}

function Cell(props: CellProps) {
  const textValue =
    props.textValue ||
    (typeof props.children === 'string'
      ? props.children
      : Array.isArray(props.children)
        ? props.children.find((child): child is string => typeof child === 'string')
        : undefined)
  return (
    <AriaCell
      {...props}
      className={cn(
        'relative box-border truncate border-b p-2 -outline-offset-2 [-webkit-tap-highlight-color:transparent] group-last/row:border-b-0 group-data-selected/row:border-accent/20 group-last/row:first:rounded-bl-lg group-last/row:last:rounded-br-lg [:is(:has(+[data-selected])_*)]:border-accent/20',
        props.className,
      )}
      style={({ hasChildItems, isTreeColumn, level }) => ({
        paddingInlineStart: isTreeColumn ? 4 + (hasChildItems ? 0 : 20) + (level - 1) * 16 : undefined,
      })}
      textValue={textValue}
    >
      {composeRenderProps(props.children, (children, { hasChildItems, isTreeColumn, isExpanded }) => (
        <>
          {hasChildItems && isTreeColumn && (
            <Button
              slot='chevron'
              className='shrink-0 cursor-default border-0 bg-transparent p-0 pr-1 align-middle [-webkit-tap-highlight-color:transparent]'
            >
              <IconChevronRight
                aria-hidden
                data-expanded={isExpanded}
                className='size-4 text-muted-foreground transition-transform duration-200 ease-in-out data-[expanded=true]:rotate-90'
              />
            </Button>
          )}
          {children}
        </>
      ))}
    </AriaCell>
  )
}

function TableLoadMoreItem({ children, ...props }: TableLoadMoreItemProps) {
  return (
    <AriaTableLoadMoreItem {...props}>
      <div className='flow-row flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground **:[svg]:size-4'>
        {children}
      </div>
    </AriaTableLoadMoreItem>
  )
}

Table.Header = TableHeader
Table.Body = TableBody
Table.Footer = TableFooter
Table.Row = Row
Table.Cell = Cell
Table.Column = Column
Table.Head = Column
Table.LoadMore = TableLoadMoreItem

export { Table, Column, TableHeader, TableBody, TableFooter, Row, Cell, TableLoadMoreItem }
export type { Selection }
