'use client'
import { IconAlertCircle, IconAlertTriangle, IconCircleCheck, IconInfoCircle, IconX } from '@tabler/icons-react'
import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Button, Text, type Placement } from 'react-aria-components'
import {
  UNSTABLE_ToastRegion as ToastRegion,
  UNSTABLE_Toast as Toast,
  UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastContent as ToastContent,
} from 'react-aria-components/Toast'
import { flushSync } from 'react-dom'
import { tv } from 'tailwind-variants'

type Content = {
  type?: 'default' | 'success' | 'error' | 'warning' | 'info'
  title: string
  description?: string
  onAction?: () => void
  actionLabel?: ReactNode
}
const DEFAULT_TIMEOUT = 4000
let currentTransition: ViewTransition | null = null
let chain: Promise<void> = Promise.resolve()

const queue = new ToastQueue<Content>({
  maxVisibleToasts: 3,
  wrapUpdate(fn) {
    if (!('startViewTransition' in document)) {
      fn()
      return
    }
    chain = chain.then(
      () =>
        new Promise<void>((resolve) => {
          const t = document.startViewTransition(() => {
            flushSync(fn)
          })
          t.ready.catch(() => {})
          t.finished.catch(() => {}).finally(resolve)
        }),
    )
  },
})

const deferred = (fn?: () => void) =>
  fn
    ? () => {
        setTimeout(async () => {
          try {
            await currentTransition!.finished
          } catch {}
          fn()
        }, 0)
      }
    : undefined

type ToastOptions = {
  type?: Content['type']
  description?: string
  timeout?: number
  onAction?: () => void
  actionLabel?: ReactNode
  onClose?: () => void
}

const toast = Object.assign(
  (title: string, options?: ToastOptions) =>
    queue.add(
      {
        type: options?.type ?? 'default',
        title,
        description: options?.description,
        actionLabel: options?.actionLabel,
        onAction: options?.onAction,
      },
      { timeout: options?.timeout ?? DEFAULT_TIMEOUT, onClose: deferred(options?.onClose) },
    ),
  {
    success: (title: string, { timeout, onClose, ...content }: Omit<ToastOptions, 'type'> = {}) =>
      queue.add(
        { type: 'success', title, ...content },
        { timeout: timeout ?? DEFAULT_TIMEOUT, onClose: deferred(onClose) },
      ),
    error: (title: string, { timeout, onClose, ...content }: Omit<ToastOptions, 'type'> = {}) =>
      queue.add(
        { type: 'error', title, ...content },
        { timeout: timeout ?? DEFAULT_TIMEOUT, onClose: deferred(onClose) },
      ),
    warning: (title: string, { timeout, onClose, ...content }: Omit<ToastOptions, 'type'> = {}) =>
      queue.add(
        { type: 'warning', title, ...content },
        { timeout: timeout ?? DEFAULT_TIMEOUT, onClose: deferred(onClose) },
      ),
    info: (title: string, { timeout, onClose, ...content }: Omit<ToastOptions, 'type'> = {}) =>
      queue.add(
        { type: 'info', title, ...content },
        { timeout: timeout ?? DEFAULT_TIMEOUT, onClose: deferred(onClose) },
      ),
    dismiss: (key: string) => queue.close(key),
    dismissAll: () => queue.clear(),
  },
)

const toastRegionStyles = tv({
  base: 'toast-region fixed z-999 grid rounded-lg outline-none [--margin:--spacing(4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:outline-solid',
  variants: {
    placement: {
      bottom: 'right-1/2 bottom-(--margin) translate-x-1/2',
      'bottom left': 'bottom-(--margin) left-(--margin)',
      'bottom right': 'right-(--margin) bottom-(--margin)',
      'bottom start': 'inset-s-(--margin) bottom-(--margin)',
      'bottom end': 'inset-e-(--margin) bottom-(--margin)',
      top: 'top-(--margin) right-1/2 translate-x-1/2',
      'top left': 'top-(--margin) left-(--margin)',
      'top right': 'top-(--margin) right-(--margin)',
      'top start': 'inset-s-(--margin) top-(--margin)',
      'top end': 'inset-e-(--margin) top-(--margin)',
      left: 'top-1/2 left-(--margin) -translate-y-1/2',
      'left top': 'top-(--margin) left-(--margin)',
      'left bottom': 'bottom-(--margin) left-(--margin)',
      start: 'inset-s-(--margin) top-1/2 -translate-y-1/2',
      'start top': 'inset-s-(--margin) top-(--margin)',
      'start bottom': 'inset-s-(--margin) bottom-(--margin)',
      right: 'top-1/2 right-(--margin) -translate-y-1/2',
      'right top': 'top-(--margin) right-(--margin)',
      'right bottom': 'right-(--margin) bottom-(--margin)',
      end: 'inset-e-(--margin) top-1/2 -translate-y-1/2',
      'end top': 'inset-e-(--margin) top-(--margin)',
      'end bottom': 'inset-e-(--margin) bottom-(--margin)',
    },
  },
  defaultVariants: {
    placement: 'bottom end',
  },
})

const toastStyles = tv({
  base: 'relative flex w-80 items-center gap-4 rounded-lg border p-4 shadow-lg shadow-sm',
  variants: {
    type: {
      default: 'border-border bg-popover text-popover-foreground',
      success:
        'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-900 dark:text-emerald-100',
      error: 'border-red-400 bg-red-100 text-red-800 dark:border-red-600 dark:bg-red-900 dark:text-red-100',
      warning:
        'border-amber-400 bg-amber-100 text-amber-800 dark:border-amber-600 dark:bg-amber-900 dark:text-amber-100',
      info: 'border-purple-400 bg-purple-100 text-purple-800 dark:border-purple-600 dark:bg-purple-900 dark:text-purple-100',
    },
  },
  defaultVariants: {
    type: 'default',
  },
})

const Toaster = ({ placement = 'bottom end' }: { placement?: Placement }) => {
  const isTop = placement.includes('top')

  return (
    <>
      <style>{`::view-transition-new(.toast):only-child { animation: slide-in 400ms; }
::view-transition-old(.toast):only-child { animation: slide-out 400ms; animation-fill-mode: forwards; }
@keyframes slide-in { from { translate: 0 ${isTop ? '-100%' : '100%'}; opacity: 0; } }
@keyframes slide-out { to { translate: 100% 0; opacity: 0; visibility: hidden; } }

.toast-item {
  grid-area: 1 / 1;
  z-index: calc(1000 - var(--index));
  transform-origin: var(--origin);
  transform:
    translateX(var(--drag-x, 0px))
    translateY(calc(var(--index) * var(--dir) * 14px))
    scale(calc(1 - var(--index) * 0.05));
  transition: transform 300ms ease, opacity 300ms ease;
}
.toast-region:hover .toast-item,
.toast-region:focus-within .toast-item {
  transform:
    translateX(var(--drag-x, 0px))
    translateY(calc(var(--index) * var(--dir) * (100% + 8px)));
}
.toast-item.is-dragging {
  transition: none;
  opacity: calc(1 - min(abs(var(--drag-x)) / 300px, 1));
}
.toast-item.is-dismissing {
  transition: transform 200ms ease-in, opacity 200ms ease-in;
}

/* Timeout ring */
@keyframes toast-countdown { to { stroke-dashoffset: 1; } }
.toast-progress {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: toast-countdown linear forwards;
}
/* Pause sama seperti React Aria: hover, fokus keyboard, dan saat drag */
.toast-region:hover .toast-progress,
.toast-region:has(:focus-visible) .toast-progress,
.toast-item.is-dragging .toast-progress {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .toast-item { transition: none; }
}`}</style>
      <ToastRegion queue={queue} data-placement={placement} className={toastRegionStyles({ placement })}>
        {({ toast }) => {
          const index = queue.visibleToasts.findIndex((t) => t.key === toast.key)

          return <ToastItem toast={toast} index={index} isTop={isTop} />
        }}
      </ToastRegion>
    </>
  )
}

type QueuedToast = Parameters<typeof queue.close>[0] extends string ? (typeof queue.visibleToasts)[number] : never

const DISMISS_THRESHOLD = 80 // px
const DISMISS_DURATION = 200 // ms
const ToastItem = ({ toast, index, isTop }: { toast: QueuedToast; index: number; isTop: boolean }) => {
  const startX = useRef<number | null>(null)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [dismissing, setDismissing] = useState(false)

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dismissing || e.button !== 0) return
    if ((e.target as HTMLElement).closest('button')) return

    startX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    queue.pauseAll()
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return
    setDragX(e.clientX - startX.current)
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return
    startX.current = null
    e.currentTarget.releasePointerCapture(e.pointerId)
    setDragging(false)
    queue.resumeAll()

    if (Math.abs(dragX) > DISMISS_THRESHOLD) {
      setDismissing(true)
      setDragX(Math.sign(dragX) * window.innerWidth)
      window.setTimeout(() => queue.close(toast.key), DISMISS_DURATION)
    } else {
      setDragX(0)
    }
  }

  return (
    <Toast
      toast={toast}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      style={
        {
          viewTransitionName: toast.key,
          viewTransitionClass: 'toast',
          '--index': Math.max(index, 0),
          '--dir': isTop ? 1 : -1,
          '--origin': isTop ? 'top center' : 'bottom center',
          '--drag-x': `${dragX}px`,
          alignSelf: isTop ? 'start' : 'end',
          opacity: dismissing ? 0 : undefined,
        } as CSSProperties
      }
      className={toastStyles({
        type: toast.content.type,
        className: [
          'toast-item cursor-grab touch-pan-y select-none',
          dragging && 'is-dragging cursor-grabbing',
          dismissing && 'is-dismissing',
        ],
      })}
    >
      <ToastContent className="group grid text-left has-data-[slot=action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-1.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg:not([class*='size-'])]:size-4">
        {toast.content.type === 'error' && <IconAlertCircle />}
        {toast.content.type === 'success' && <IconCircleCheck />}
        {toast.content.type === 'warning' && <IconAlertTriangle />}
        {toast.content.type === 'info' && <IconInfoCircle />}
        <Text slot='title' className='text-sm font-semibold group-has-[>svg]:col-start-2'>
          {toast.content.title}
        </Text>
        {toast.content.description && (
          <Text slot='description' className='text-xs'>
            {toast.content.description}
          </Text>
        )}
        {toast.content.onAction && (
          <Button
            data-slot='action'
            className="absolute right-3.5 bottom-3.5 inline-flex gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary pressed:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5"
            onPress={toast.content.onAction}
          >
            {toast.content.actionLabel ?? 'Action'}
          </Button>
        )}
      </ToastContent>
      <div className='absolute -top-2 -right-2 size-6'>
        {toast.timeout != null && (
          <svg
            viewBox='0 0 24 24'
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 size-6 -rotate-90 text-current'
          >
            <circle
              cx='12'
              cy='12'
              r='10'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              opacity={toast.timeout > 0 ? '0.2' : '1'}
            />
            <circle
              className='toast-progress'
              cx='12'
              cy='12'
              r='10'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              pathLength={1}
              style={{ animationDuration: `${toast.timeout}ms` }}
            />
          </svg>
        )}
        <Button
          slot='close'
          aria-label='Close'
          className='absolute inset-0.75 flex appearance-none items-center justify-center rounded-full bg-popover text-popover-foreground outline-none [-webkit-tap-highlight-color:transparent] hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:outline-solid'
        >
          <IconX className='size-3' />
        </Button>
      </div>
    </Toast>
  )
}

export { Toaster, toast }
