'use client'

import { IconCheck } from '@tabler/icons-react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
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

import { Button } from './button'

function Wizard(props: WizardProps) {
  return (
    <AriaWizard
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn('flex max-w-full flex-col gap-4 text-sm', className),
      )}
    />
  )
}

function WizardStepList<T extends object>(props: WizardStepListProps<T>) {
  return (
    <AriaWizardStepList
      {...props}
      className={composeRenderProps(props.className, (className) => cn('flex', className))}
    />
  )
}

const markerStyles = cva(
  'col-start-2 row-start-1 box-border flex size-6 items-center justify-center rounded-lg border text-xs transition group-hover/wizard-step:scale-110 focus-visible:ring-2 focus-visible:ring-ring/50',
  {
    variants: {
      isUpcoming: {
        true: 'border-border',
        false:
          'border-transparent bg-primary text-primary-foreground forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]',
      },
    },
  },
)

function WizardStep(props: WizardStepProps) {
  return (
    <AriaWizardStep
      {...props}
      className={composeRenderProps(props.className, (className) =>
        cn(
          'group/wizard-step grid flex-1 cursor-default grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-foreground outline-0 [-webkit-tap-highlight-color:transparent] data-selected:font-semibold',
          'hover:text-primary disabled:opacity-50 forced-colors:disabled:text-[GrayText]',
          'before:col-start-1 before:row-start-1 before:border-t before:border-border first:before:hidden forced-colors:before:border-[ButtonBorder]',
          'after:col-start-3 after:row-start-1 after:border-t after:border-border last:after:hidden forced-colors:after:border-[ButtonBorder]',
          '[:is([data-selected],[data-completed])+&:is([data-selected],[data-completed])]:before:border-primary forced-colors:[:is([data-selected],[data-completed])+&:is([data-selected],[data-completed])]:before:border-[Highlight]',
          '[&:is([data-selected],[data-completed]):has(+:is([data-selected],[data-completed]))]:after:border-primary forced-colors:[&:is([data-selected],[data-completed]):has(+:is([data-selected],[data-completed]))]:after:border-[Highlight]',
          className,
        ),
      )}
    >
      {composeRenderProps(props.children, (children, { isSelected, isCompleted, stepNumber }) => (
        <>
          <span className={markerStyles({ isUpcoming: !isSelected && !isCompleted })} aria-hidden>
            {isCompleted ? <IconCheck className='size-3.5' /> : stepNumber}
          </span>
          <span className='col-span-full row-start-2 overflow-hidden px-0.5 text-ellipsis'>{children}</span>
        </>
      ))}
    </AriaWizardStep>
  )
}

function WizardPanels<T extends object>(props: WizardPanelsProps<T>) {
  return <AriaWizardPanels {...props} />
}

function WizardPanel(props: WizardPanelProps) {
  return (
    <AriaWizardPanel
      {...props}
      className={composeRenderProps(props.className, (className) => cn('box-border p-4 text-sm', className))}
    />
  )
}

function WizardButtons() {
  return (
    <div className='flex justify-between'>
      <Button slot='previous' variant='outline'>
        Back
      </Button>
      <Button slot='next'>Next</Button>
    </div>
  )
}

Wizard.StepList = WizardStepList
Wizard.Step = WizardStep
Wizard.Panels = WizardPanels
Wizard.Panel = WizardPanel
Wizard.Buttons = WizardButtons

export { Wizard, WizardStepList, WizardStep, WizardPanels, WizardPanel, WizardButtons }
