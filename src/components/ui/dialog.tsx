'use client'

import { IconAlertCircle, IconInfoCircle, IconX } from '@tabler/icons-react'
import { cn } from 'cn'
import { type ComponentProps, type ComponentPropsWithRef, type ReactNode } from 'react'
import { composeRenderProps } from 'react-aria-components'
import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  type DialogProps,
  type DialogTriggerProps,
} from 'react-aria-components/Dialog'
import { Heading } from 'react-aria-components/Dialog'
import { ModalOverlay, type ModalOverlayProps, Modal } from 'react-aria-components/Modal'
import { chain } from 'react-aria/chain'

import { Button } from './button'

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
    className={cn(
      'fixed inset-0 isolate z-50 bg-black/10 duration-100 data-entering:animate-in data-entering:fade-in-0 data-exiting:animate-out data-exiting:fade-out-0 supports-backdrop-filter:backdrop-blur-xs',
      overlayClassName,
    )}
  >
    <Modal
      className={composeRenderProps(className, (className) =>
        cn(
          'fixed top-1/2 left-1/2 grid w-full max-w-[min(90vw,450px)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border bg-popover bg-clip-padding p-4 text-left align-middle text-popover-foreground data-entering:animate-in data-entering:duration-100 data-entering:zoom-in-95 data-exiting:animate-out data-exiting:duration-100 data-exiting:zoom-out-95 forced-colors:bg-[Canvas]',
          className,
        ),
      )}
      data-slot='dialog-content'
    >
      <AriaDialog
        className='flex size-[inherit] max-h-[calc(var(--visual-viewport-height)*0.9)] w-full flex-col gap-[inherit] outline-none'
        data-slot='dialog'
      >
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

const DialogHeader = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={cn('flex flex-col gap-2', className)} data-slot='dialog-header' {...props} />
)

const DialogFooter = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    {...props}
    className={cn(
      '-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end',
      className,
    )}
    data-slot='dialog-footer'
  />
)

const DialogTitle = ({ className, ...props }: Omit<ComponentProps<typeof Heading>, 'slot'>) => (
  <Heading
    {...props}
    className={cn('text-base leading-none font-medium', className)}
    data-slot='dialog-title'
    slot='title'
  />
)

const DialogDescription = ({ className, ...props }: Omit<ComponentProps<'div'>, 'slot'>) => (
  <p
    {...props}
    className={cn(
      'text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
      className,
    )}
    data-slot='dialog-description'
  />
)

const DialogBody = ({ className, ...props }: ComponentPropsWithRef<'div'>) => (
  <div
    {...props}
    className={cn('isolate -mx-4 -mb-4 flex-1 overflow-auto rounded-b-xl border-t p-4 will-change-scroll', className)}
    data-slot='dialog-body'
  />
)

interface AlertDialogProps extends Omit<DialogProps, 'children'> {
  title: string
  children: ReactNode
  variant?: 'info' | 'destructive'
  actionLabel: string
  cancelLabel?: string
  onAction?: () => void
}

function AlertDialog({ title, variant, cancelLabel, actionLabel, onAction, children, ...props }: AlertDialogProps) {
  return (
    <AriaDialog role='alertdialog' {...props}>
      {({ close }) => (
        <>
          <Heading slot='title' className='my-0 text-xl leading-6 font-semibold'>
            {title}
          </Heading>
          <div
            className={`absolute top-6 right-6 size-6 stroke-2 ${variant === 'destructive' ? 'text-destructive' : 'text-primary'}`}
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
