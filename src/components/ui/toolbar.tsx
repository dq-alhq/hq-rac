import { cn } from 'cn'
import { Group, ToolbarContext, useSlottedContext, type GroupProps } from 'react-aria-components'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { Toolbar as AriaToolbar, type ToolbarProps } from 'react-aria-components/Toolbar'

import { Separator } from './separator'

function Toolbar({ orientation = 'horizontal', className, ...props }: ToolbarProps) {
  return (
    <ToolbarContext.Provider value={{ orientation: orientation }}>
      <AriaToolbar
        {...props}
        data-slot='toolbar'
        className={composeRenderProps(className, (className, { orientation }) =>
          cn(
            'group/toolbar inline-flex scrollbar-none flex-row gap-1 rounded-lg border p-1 [-ms-overflow-style:none] **:data-[slot=control]:focus-visible:z-10 [&::-webkit-scrollbar]:hidden',
            orientation === 'horizontal' ? 'flex-row items-center' : 'flex-col items-start',
            className,
          ),
        )}
      />
    </ToolbarContext.Provider>
  )
}

function ToolbarGroup({ className, ...props }: GroupProps) {
  const ctx = useSlottedContext(ToolbarContext)!
  const orientation = ctx.orientation ?? 'horizontal'
  return (
    <Group
      className={composeRenderProps(className, (className) =>
        cn(
          'group/toolbar-group inline-flex scrollbar-none flex-row [-ms-overflow-style:none] **:data-[slot=control]:focus-visible:z-10 [&::-webkit-scrollbar]:hidden',
          orientation === 'horizontal'
            ? 'scrollbar-none flex-row items-center rounded-md [-ms-overflow-style:none] **:text-center **:data-[slot=control]:rounded-none **:data-[slot=control]:border-s-transparent [&::-webkit-scrollbar]:hidden [&>[data-slot=control]:not(:has(~[data-slot]))]:rounded-e-md [&>[data-slot=control]:not([data-slot]~[data-slot])]:rounded-s-md [&>[data-slot=control]:not([data-slot]~[data-slot])]:border-s-border [&>[data-slot=field]:not(:has(~[data-slot]))>[data-slot=control]]:rounded-e-md [&>[data-slot=field]:not([data-slot]~[data-slot])>[data-slot=control]]:rounded-s-md [&>[data-slot=field]:not([data-slot]~[data-slot])>[data-slot=control]]:border-s-border'
            : 'flex-col items-start rounded-md [-ms-overflow-style:none] **:text-center **:data-[slot=control]:rounded-none **:data-[slot=control]:border-t-transparent [&::-webkit-scrollbar]:hidden [&>[data-slot=control]:not(:has(~[data-slot]))]:rounded-b-md [&>[data-slot=control]:not([data-slot]~[data-slot])]:rounded-t-md [&>[data-slot=control]:not([data-slot]~[data-slot])]:border-t-border [&>[data-slot=field]:not(:has(~[data-slot]))>[data-slot=control]]:rounded-b-md [&>[data-slot=field]:not([data-slot]~[data-slot])>[data-slot=control]]:rounded-t-md [&>[data-slot=field]:not([data-slot]~[data-slot])>[data-slot=control]]:border-t-border',
          className,
        ),
      )}
      {...props}
    />
  )
}

function ToolbarSeparator() {
  const { orientation } = useSlottedContext(ToolbarContext)!
  return <Separator orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'} />
}

Toolbar.Group = ToolbarGroup
Toolbar.Separator = ToolbarSeparator

export { Toolbar, ToolbarGroup, ToolbarSeparator }
