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
            'group/toolbar inline-flex scrollbar-none flex-row [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden',
            orientation === 'horizontal'
              ? 'scrollbar-none flex-row items-center divide-x divide-border [-ms-overflow-style:none] **:text-center *:not-first-of-type:**:data-[slot=control]:rounded-s-none *:not-first-of-type:**:data-[slot=control]:border-s-transparent *:not-last-of-type:**:data-[slot=control]:rounded-e-none *:not-last-of-type:**:data-[slot=control]:border-e-transparent [&::-webkit-scrollbar]:hidden'
              : 'flex-col items-start',
            className,
          ),
        )}
      />
    </ToggleButtonGroupContext.Provider>
  )
}
