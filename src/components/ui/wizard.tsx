'use client'
import { IconCheck } from '@tabler/icons-react'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import {
  Wizard as AriaWizard,
  WizardPanel as AriaWizardPanel,
  type WizardPanelProps,
  WizardPanels as AriaWizardPanels,
  type WizardPanelsProps,
  type WizardProps,
  WizardStep as AriaWizardStep,
  WizardStepList as AriaWizardStepList,
  type WizardStepListProps,
  type WizardStepProps,
} from 'react-aria-components/Wizard'
import { tv } from 'tailwind-variants'

import { Button } from './button'
import { cx, focusRing } from './utils'

export function Wizard(props: WizardProps) {
  return (
    <AriaWizard {...props} className={cx(props.className, 'flex w-100 max-w-full flex-col gap-4 font-sans text-sm')} />
  )
}

export function WizardStepList<T extends object>(props: WizardStepListProps<T>) {
  return <AriaWizardStepList {...props} className={cx(props.className, 'flex')} />
}

const stepStyles = tv({
  base: [
    // The marker sits between two connector lines, with the label below.
    'group/wizard-step grid flex-1 cursor-default grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-neutral-800 outline-0 [-webkit-tap-highlight-color:transparent] dark:text-neutral-200 selected:font-semibold',
    'hover:text-neutral-950 disabled:text-neutral-600 dark:hover:text-white dark:disabled:text-neutral-400 forced-colors:disabled:text-[GrayText]',
    // Each step draws its half of the line to each neighbor, so the lines connect the markers even when steps have different widths.
    'before:col-start-1 before:row-start-1 before:border-t before:border-neutral-400 first:before:hidden forced-colors:before:border-[ButtonBorder]',
    'after:col-start-3 after:row-start-1 after:border-t after:border-neutral-400 last:after:hidden forced-colors:after:border-[ButtonBorder]',
    // Highlight the line between two steps that are both selected or completed.
    '[:is([data-selected],[data-completed])+&:is([data-selected],[data-completed])]:before:border-blue-600 forced-colors:[:is([data-selected],[data-completed])+&:is([data-selected],[data-completed])]:before:border-[Highlight]',
    '[&:is([data-selected],[data-completed]):has(+:is([data-selected],[data-completed]))]:after:border-blue-600 forced-colors:[&:is([data-selected],[data-completed]):has(+:is([data-selected],[data-completed]))]:after:border-[Highlight]',
  ],
})

const markerStyles = tv({
  extend: focusRing,
  base: 'col-start-2 row-start-1 box-border flex size-6 items-center justify-center rounded-full border text-xs',
  variants: {
    isUpcoming: {
      true: 'border-neutral-500 dark:border-neutral-400',
      false:
        'border-transparent bg-blue-600 text-white forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]',
    },
  },
})

export function WizardStep(props: WizardStepProps) {
  return (
    <AriaWizardStep {...props} className={cx(props.className, stepStyles())}>
      {composeRenderProps(props.children, (children, { isSelected, isCompleted, isFocusVisible, stepNumber }) => (
        <>
          {/* The step already announces whether it is completed, so the marker is hidden. */}
          <span className={markerStyles({ isUpcoming: !isSelected && !isCompleted, isFocusVisible })} aria-hidden>
            {isCompleted ? <IconCheck className='size-3.5' /> : stepNumber}
          </span>
          <span className='col-span-full row-start-2 overflow-hidden px-0.5 text-ellipsis group-hover/wizard-step:underline'>
            {children}
          </span>
        </>
      ))}
    </AriaWizardStep>
  )
}

export function WizardPanels<T extends object>(props: WizardPanelsProps<T>) {
  return <AriaWizardPanels {...props} />
}

const panelStyles = tv({
  extend: focusRing,
  base: 'box-border p-4 text-sm text-neutral-900 dark:text-neutral-100',
})

export function WizardPanel(props: WizardPanelProps) {
  return (
    <AriaWizardPanel
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        panelStyles({ ...renderProps, className }),
      )}
    />
  )
}

// Back and Next buttons that move between steps, skipping disabled steps. They can render anywhere
// inside the <Wizard>, and are disabled when there is no previous or next step.
export function WizardButtons() {
  return (
    <div className='flex justify-between'>
      <Button slot='previous' variant='secondary'>
        Back
      </Button>
      <Button slot='next'>Next</Button>
    </div>
  )
}
