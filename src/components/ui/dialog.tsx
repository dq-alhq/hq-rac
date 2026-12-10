'use client'

import { IconAlertCircle, IconInfoCircle, IconX } from '@tabler/icons-react'
import { type ComponentProps, type ComponentPropsWithRef, type ReactNode } from 'react'
import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  type DialogProps,
  type DialogTriggerProps,
} from 'react-aria-components/Dialog'
import { Heading } from 'react-aria-components/Dialog'
import { ModalOverlay, type ModalOverlayProps, Modal } from 'react-aria-components/Modal'
import { chain } from 'react-aria/chain'
import { twMerge } from 'tailwind-variants'

import { Button } from './button'
import { cx } from './utils'

const Dialog = ({ ...props }: DialogTriggerProps) => <AriaDialogTrigger data-slot='dialog-trigger' {...props} />

const DialogContent = ({
  className,
  children,
  showCloseButton = true,
  isDismissable = true,
  overlayClassName,
  ...props
}: Omit<ModalOverlayProps, 'className' | 'children'> &
  Pick<ComponentProps<typeof Modal>, 'isDismissable'> & {
    className?: string
    children: ReactNode
    showCloseButton?: boolean
    overlayClassName?: string
  }) => (
  <ModalOverlay
    isDismissable={isDismissable}
    {...props}
    className={twMerge(
      'fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs entering:animate-in entering:fade-in-0 exiting:animate-out exiting:fade-out-0',
      overlayClassName,
    )}
  >
    <Modal
      className={cx(
        className,
        'fixed top-1/2 left-1/2 grid max-h-[calc(var(--visual-viewport-height)*0.9)] w-full max-w-[min(90vw,450px)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border bg-popover bg-clip-padding p-4 text-left align-middle text-popover-foreground forced-colors:bg-[Canvas] entering:animate-in entering:duration-100 entering:zoom-in-95 exiting:animate-out exiting:duration-100 exiting:zoom-out-95',
      )}
      data-slot='dialog-content'
    >
      <AriaDialog className='[display:inherit] gap-[inherit] outline-none' data-slot='dialog'>
        {children}
        {showCloseButton && (
          <Button className='absolute top-2 right-2' size='icon-sm' variant='ghost' slot='close'>
            <IconX />
            <span className='sr-only'>Close</span>
          </Button>
        )}
      </AriaDialog>
    </Modal>
  </ModalOverlay>
)

interface AlertDialogProps extends Omit<DialogProps, 'children'> {
  title: string
  children: ReactNode
  variant?: 'info' | 'destructive'
  actionLabel: string
  cancelLabel?: string
  onAction?: () => void
}

const DialogHeader = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={twMerge('flex flex-col gap-2', className)} data-slot='dialog-header' {...props} />
)

const DialogFooter = ({
  className,
  showCloseButton = false,
  children,
  ...props
}: ComponentProps<'div'> & {
  showCloseButton?: boolean
}) => (
  <div
    className={twMerge(
      '-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end',
      className,
    )}
    data-slot='dialog-footer'
    {...props}
  >
    {children}
    {showCloseButton && (
      <Button variant='outline' size='icon'>
        Close
      </Button>
    )}
  </div>
)

const DialogTitle = ({ className, ...props }: Omit<ComponentProps<typeof Heading>, 'slot'>) => (
  <Heading
    className={twMerge('text-base leading-none font-medium', className)}
    data-slot='dialog-title'
    slot='title'
    {...props}
  />
)

const DialogDescription = ({ className, ...props }: Omit<ComponentProps<'div'>, 'slot'>) => (
  <p
    className={twMerge(
      'text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
      className,
    )}
    data-slot='dialog-description'
    {...props}
  />
)

const DialogBody = ({ className, ...props }: ComponentPropsWithRef<'div'>) => (
  <div
    className={twMerge(
      'isolate -mx-4 -mb-4 flex flex-1 flex-col overflow-auto rounded-b-xl border-t p-4 will-change-scroll',
      className,
    )}
    data-slot='body'
    {...props}
  />
)

function AlertDialog({ title, variant, cancelLabel, actionLabel, onAction, children, ...props }: AlertDialogProps) {
  return (
    <AriaDialog role='alertdialog' {...props}>
      {({ close }) => (
        <>
          <Heading slot='title' className='my-0 text-xl leading-6 font-semibold'>
            {title}
          </Heading>
          <div
            className={`absolute top-6 right-6 h-6 w-6 stroke-2 ${variant === 'destructive' ? 'text-red-500' : 'text-blue-500'}`}
          >
            {variant === 'destructive' ? <IconAlertCircle aria-hidden /> : <IconInfoCircle aria-hidden />}
          </div>
          <p className='mt-3 text-neutral-500 dark:text-neutral-400'>{children}</p>
          <div className='mt-6 flex justify-end gap-2'>
            <Button variant='secondary' onPress={close}>
              {cancelLabel || 'Cancel'}
            </Button>
            <Button
              variant={variant === 'destructive' ? 'destructive' : 'primary'}
              autoFocus
              onPress={chain(onAction, close)}
            >
              {actionLabel}
            </Button>
          </div>
        </>
      )}
    </AriaDialog>
  )
}

Dialog.Content = DialogContent
Dialog.Header = DialogHeader
Dialog.Footer = DialogFooter
Dialog.Title = DialogTitle
Dialog.Description = DialogDescription
Dialog.Body = DialogBody

export {
  Heading,
  DialogContent,
  Dialog,
  AlertDialog,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogBody,
}
