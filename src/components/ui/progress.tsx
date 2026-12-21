'use client'

import type { ReactNode, RefObject } from 'react'

import { IconCheck } from '@tabler/icons-react'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components'
import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps,
} from 'react-aria-components/ProgressBar'
import {
  ProgressList as AriaProgressList,
  ProgressListItem as AriaProgressListItem,
  ProgressListItemContent as AriaProgressListItemContent,
  type ProgressListItemProps as AriaProgressListItemProps,
  type ProgressListProps,
} from 'react-aria-components/ProgressList'

import { Label } from './field'

export interface ProgressBarProps extends AriaProgressBarProps {
  label?: string
  ref?: RefObject<HTMLDivElement>
  showOutput?: boolean
}

function ProgressBar({ label, showOutput, ...props }: ProgressBarProps) {
  return (
    <AriaProgressBar
      {...props}
      className={composeRenderProps(props.className, (className) => cn('flex w-full flex-col gap-2', className))}
    >
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          {(label || showOutput) && (
            <div className='flex justify-between gap-2'>
              {label && <Label>{label}</Label>}
              {showOutput && <span className='ml-auto text-sm text-muted-foreground'>{valueText}</span>}
            </div>
          )}
          <div className='relative h-2 max-w-full overflow-hidden rounded-full bg-input outline-1 -outline-offset-1 outline-transparent'>
            <style>{`
                    @keyframes progress-slide {
                      0% { inset-inline-start: 0% }
                      50% { inset-inline-start: 100% }
                      100% { inset-inline-start: 0% }
                    }
                  `}</style>
            <div
              className={`absolute top-0 h-full rounded-full bg-primary transition-[width] forced-colors:bg-[Highlight] ${isIndeterminate ? 'animate-[progress-slide_2000ms_ease-in-out_infinite]' : 'left-0'}`}
              style={{ width: (isIndeterminate ? 40 : percentage) + '%' }}
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  )
}

function ProgressList<T>(props: ProgressListProps<T>) {
  return <AriaProgressList {...props} className={cn('m-0 flex w-full list-none p-0 text-sm', props.className)} />
}

export interface ProgressListItemProps extends Omit<AriaProgressListItemProps, 'children'> {
  children: ReactNode
}

function ProgressListItem({ children, ...props }: ProgressListItemProps) {
  return (
    <AriaProgressListItem
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('flex-1 data-current:font-medium data-current:text-primary', className),
      )}
    >
      {({ isCurrent, isCompleted, stepNumber }) => (
        <AriaProgressListItemContent
          className={cn(
            'grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center',
            'before:col-start-1 before:row-start-1 before:border-t before:border-input forced-colors:before:border-[ButtonBorder] [:first-child>&]:before:hidden',
            'after:col-start-3 after:row-start-1 after:border-t after:border-input forced-colors:after:border-[ButtonBorder] [:last-child>&]:after:hidden',
            '[:is([data-current],[data-completed])+:is([data-current],[data-completed])>&]:before:border-primary forced-colors:[:is([data-current],[data-completed])+:is([data-current],[data-completed])>&]:before:border-[Highlight]',
            '[:is([data-current],[data-completed]):has(+:is([data-current],[data-completed]))>&]:after:border-primary forced-colors:[:is([data-current],[data-completed]):has(+:is([data-current],[data-completed]))>&]:after:border-[Highlight]',
          )}
        >
          <span
            className={cn(
              'col-start-2 row-start-1 box-border flex size-6 items-center justify-center rounded-full border text-xs',
              !isCurrent && !isCompleted ? 'bg-input' : 'bg-primary text-primary-foreground',
            )}
            aria-hidden
          >
            {isCompleted ? <IconCheck className='size-3.5' /> : stepNumber}
          </span>
          <span className='col-span-full row-start-2 px-1'>{children}</span>
        </AriaProgressListItemContent>
      )}
    </AriaProgressListItem>
  )
}

export interface ProgressCircleProps extends Omit<ProgressBarProps, 'className'> {
  className?: string
  ref?: RefObject<HTMLDivElement>
  showOutput?: boolean
}

function ProgressCircle({ className, ...props }: ProgressCircleProps) {
  const c = '50%'
  const r = 'calc(50% - 2px)'
  return (
    <AriaProgressBar
      className={composeRenderProps(className, (className) => cn('relative size-14 text-primary', className))}
      {...props}
    >
      {(values) => (
        <>
          <svg className='absolute z-10 shrink-0' viewBox='0 0 24 24' fill='none' data-slot='icon'>
            <circle cx={c} cy={c} r={r} strokeWidth={3} stroke='var(--input)' />
            {!values.isIndeterminate ? (
              <circle
                cx={c}
                cy={c}
                r={r}
                strokeWidth={3}
                stroke='currentColor'
                pathLength={100}
                strokeDasharray='100 200'
                strokeDashoffset={100 - (values.percentage ?? 0)}
                strokeLinecap='round'
                transform='rotate(-90)'
                className='origin-center transition-[stroke-dashoffset] forced-colors:bg-[Highlight]'
              />
            ) : (
              <circle
                cx={c}
                cy={c}
                r={r}
                strokeWidth={3}
                stroke='currentColor'
                pathLength={100}
                strokeDasharray='100 200'
                strokeDashoffset={100 - 30}
                strokeLinecap='round'
                className='origin-center animate-[spin_1s_cubic-bezier(0.4,0,0.2,1)_infinite]'
              />
            )}
          </svg>
          {props.children && (
            <div className='absolute inset-0 flex items-center justify-center text-xs' data-slot='label'>
              {typeof props.children === 'function' ? props.children(values) : props.children}
            </div>
          )}
          {props.showOutput && (
            <div className='absolute inset-0 flex items-center justify-center text-xs' data-slot='label'>
              {values.valueText}
            </div>
          )}
        </>
      )}
    </AriaProgressBar>
  )
}

ProgressList.Item = ProgressListItem

export { ProgressBar, ProgressList, ProgressListItem, ProgressCircle }
