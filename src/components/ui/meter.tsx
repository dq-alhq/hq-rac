'use client'

import { IconAlertTriangle } from '@tabler/icons-react'
import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { Meter as AriaMeter, type MeterProps as AriaMeterProps } from 'react-aria-components/Meter'

import { Label } from './field'

export interface MeterProps extends AriaMeterProps {
  label?: string
  showOutput?: boolean
}

export function Meter({ label, showOutput, ...props }: MeterProps) {
  return (
    <AriaMeter
      {...props}
      className={composeRenderProps(props.className, (className) => cn('flex w-full flex-col gap-2', className))}
    >
      {({ percentage, valueText }) => (
        <>
          {(label || showOutput) && (
            <div className='flex justify-between gap-2'>
              {label && <Label>{label}</Label>}
              {showOutput && (
                <span className={`ml-auto text-sm ${percentage >= 80 ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {percentage >= 80 && (
                    <IconAlertTriangle aria-label='Alert' className='mr-1.5 inline-block size-4 align-text-bottom' />
                  )}
                  {valueText}
                </span>
              )}
            </div>
          )}
          <div className='relative h-2 max-w-full rounded-lg bg-input outline-1 -outline-offset-1 outline-transparent'>
            <div
              className={`absolute top-0 left-0 h-full rounded-lg transition-[width,color] ${getColor(percentage)} forced-colors:bg-[Highlight]`}
              style={{ width: percentage + '%' }}
            />
          </div>
        </>
      )}
    </AriaMeter>
  )
}

function getColor(percentage: number) {
  if (percentage < 50) {
    return 'bg-[oklch(from_var(--primary)_l_0.5_145)]'
  }

  if (percentage < 80) {
    return 'bg-[oklch(from_var(--primary)_l_1_100)]'
  }

  return 'bg-destructive'
}
