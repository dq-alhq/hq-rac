import { cn } from 'cn'
import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { ToggleButtonGroupContext } from 'react-aria-components/ToggleButtonGroup'
import { Toolbar as AriaToolbar, type ToolbarProps } from 'react-aria-components/Toolbar'

export function Toolbar({ orientation, className, ...props }: ToolbarProps) {
  return (
    <ToggleButtonGroupContext.Provider value={{ orientation: orientation }}>
      <AriaToolbar
        {...props}
        data-slot='toolbar'
        className={composeRenderProps(className, (className, { orientation }) =>
          cn(
            'group/toolbar inline-flex scrollbar-none flex-row [-ms-overflow-style:none] **:data-[slot=control]:focus-visible:z-10 [&::-webkit-scrollbar]:hidden',
            orientation === 'horizontal'
              ? 'scrollbar-none flex-row items-center divide-x divide-border rounded-lg border [-ms-overflow-style:none] **:text-center **:data-[slot=control]:rounded-none **:data-[slot=control]:border-none [&::-webkit-scrollbar]:hidden [&>[data-slot=control]:not(:has(~[data-slot]))]:rounded-e-lg [&>[data-slot=control]:not([data-slot]~[data-slot])]:rounded-s-lg [&>[data-slot=field]:not(:has(~[data-slot]))>[data-slot=control]]:rounded-e-lg [&>[data-slot=field]:not([data-slot]~[data-slot])>[data-slot=control]]:rounded-s-lg'
              : 'flex-col items-start',
            className,
          ),
        )}
      />
    </ToggleButtonGroupContext.Provider>
  )
}
