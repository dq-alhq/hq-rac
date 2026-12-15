'use client'

import { IconChevronRight, IconLayoutSidebar } from '@tabler/icons-react'
import { cn } from 'cn'
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { Collection } from 'react-aria-components'
import { type ButtonProps, Button as AriaButton } from 'react-aria-components/Button'
import {
  NavigationTree,
  NavigationTreeHeader,
  NavigationTreeItem,
  NavigationTreeItemContent,
  NavigationTreeSection,
  type NavigationTreeItemProps,
  type NavigationTreeProps,
  type NavigationTreeSectionProps,
} from 'react-aria-components/NavigationTree'
import { Separator } from 'react-aria-components/Separator'

import { useIsMobile } from '@/hooks/use-mobile'

import { Button } from './button'
import { Link, type LinkProps } from './link'
import { SheetDescription, SheetContent, SheetHeader, SheetTitle } from './sheet'
import { Skeleton } from './skeleton'
import { Tooltip, TooltipContent } from './tooltip'

const SIDEBAR_COOKIE_NAME = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = '16rem'
const SIDEBAR_WIDTH_MOBILE = '18rem'
const SIDEBAR_WIDTH_ICON = '3rem'
const SIDEBAR_KEYBOARD_SHORTCUT = 'b'

type SidebarContextProps = {
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
  renderLink: LinkProps['render']
}

const SidebarContext = createContext<SidebarContextProps | null>(null)

const useSidebar = () => {
  const context = use(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.')
  }

  return context
}

const SidebarProvider = ({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  renderLink,
  ...props
}: ComponentProps<'div'> & { renderLink?: LinkProps['render'] } & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) => {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === 'function' ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      // biome-ignore lint/suspicious/noDocumentCookie: false-positive
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open],
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = useCallback(() => {
    return isMobile ? setOpenMobile((openMobile) => !openMobile) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? 'expanded' : 'collapsed'

  const contextValue = useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      renderLink,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar, renderLink],
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        className={cn('group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar', className)}
        data-slot='sidebar-wrapper'
        style={
          {
            '--sidebar-width': SIDEBAR_WIDTH,
            '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

const Sidebar = ({
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  className,
  children,
  dir,
  ...props
}: ComponentProps<'div'> & {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
}) => {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === 'none' && !isMobile) {
    return (
      <div
        className='group peer hidden text-sidebar-foreground md:block'
        data-collapsible='none'
        data-side={side}
        data-slot='sidebar'
        data-state='expanded'
        data-variant={variant}
      >
        {/* This is what handles the sidebar gap on desktop */}
        <div
          className='relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear group-data-[side=right]:rotate-180'
          data-slot='sidebar-gap'
        />
        <div
          className={cn(
            'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:-left-(--sidebar-width) data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:-right-(--sidebar-width) md:flex',
            // Adjust the padding for floating and inset variants.
            variant === 'floating' || variant === 'inset'
              ? 'p-2'
              : 'group-data-[side=left]:border-r group-data-[side=right]:border-l',
            className,
          )}
          data-side={side}
          data-slot='sidebar-container'
          {...props}
        >
          <div
            className='flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border'
            data-sidebar='sidebar'
            data-slot='sidebar-inner'
          >
            {children}
          </div>
        </div>
      </div>
    )
  }

  if (isMobile) {
    return (
      <SheetContent
        className='bg-sidebar p-0 text-sidebar-foreground **:data-[slot=sheet]:w-(--sidebar-width) [&>button]:hidden'
        data-mobile='true'
        data-sidebar='sidebar'
        data-slot='sidebar'
        dir={dir}
        isOpen={openMobile}
        onOpenChange={setOpenMobile}
        position={side}
        style={
          {
            '--sidebar-width': SIDEBAR_WIDTH_MOBILE,
          } as CSSProperties
        }
        {...props}
      >
        <SheetHeader className='sr-only'>
          <SheetTitle>Sidebar</SheetTitle>
          <SheetDescription>Displays the mobile sidebar.</SheetDescription>
        </SheetHeader>
        <div className='flex h-full w-full flex-col'>{children}</div>
      </SheetContent>
    )
  }

  return (
    <div
      className='group peer hidden text-sidebar-foreground md:block'
      data-collapsible={state === 'collapsed' ? collapsible : ''}
      data-side={side}
      data-slot='sidebar'
      data-state={state}
      data-variant={variant}
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        className={cn(
          'relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear',
          'group-data-[collapsible=offcanvas]:w-0',
          'group-data-[side=right]:rotate-180',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)',
        )}
        data-slot='sidebar-gap'
      />
      <div
        className={cn(
          'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:-left-(--sidebar-width) data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:-right-(--sidebar-width) md:flex',
          // Adjust the padding for floating and inset variants.
          variant === 'floating' || variant === 'inset'
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
          className,
        )}
        data-side={side}
        data-slot='sidebar-container'
        {...props}
      >
        <div
          className='flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border'
          data-sidebar='sidebar'
          data-slot='sidebar-inner'
        >
          {children}
        </div>
      </div>
    </div>
  )
}

const SidebarTrigger = ({ onPress, ...props }: ComponentProps<typeof Button>) => {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar='trigger'
      data-slot='sidebar-trigger'
      onPress={(event) => {
        onPress?.(event)
        toggleSidebar()
      }}
      size='icon-sm'
      variant='ghost'
      {...props}
    >
      <IconLayoutSidebar className='cn-rtl-flip' />
      <span className='sr-only'>Toggle Sidebar</span>
    </Button>
  )
}

const SidebarRail = ({ className, ...props }: ComponentProps<'button'>) => {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      aria-label='Toggle Sidebar'
      className={cn(
        'absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:inset-s-1/2 after:w-0.5 hover:after:bg-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2',
        'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
        '[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
        'group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar',
        '[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
        '[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
        className,
      )}
      data-sidebar='rail'
      data-slot='sidebar-rail'
      onClick={toggleSidebar}
      tabIndex={-1}
      title='Toggle Sidebar'
      {...props}
    />
  )
}

const SidebarInset = ({ className, ...props }: ComponentProps<'main'>) => (
  <main
    className={cn(
      'relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2',
      className,
    )}
    data-slot='sidebar-inset'
    {...props}
  />
)

const SidebarHeader = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={cn('flex flex-col gap-2 p-2', className)}
    data-sidebar='header'
    data-slot='sidebar-header'
    {...props}
  />
)

const SidebarFooter = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={cn('flex flex-col gap-2 p-2', className)}
    data-sidebar='footer'
    data-slot='sidebar-footer'
    {...props}
  />
)

const SidebarSeparator = ({ className, ...props }: ComponentProps<typeof Separator>) => (
  <Separator
    className={cn('w-auto bg-sidebar-border', className)}
    data-sidebar='separator'
    data-slot='sidebar-separator'
    {...props}
  />
)

const SidebarContent = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={cn(
      'flex min-h-0 flex-1 flex-col gap-0.5 overflow-auto group-data-[collapsible=icon]:overflow-x-hidden',
      className,
    )}
    data-sidebar='content'
    data-slot='sidebar-content'
    {...props}
  />
)

const SidebarNav = <T extends object>(props: NavigationTreeProps<T>) => {
  return (
    <NavigationTree
      aria-label='Sidebar Navigation'
      data-slot='sidebar-nav'
      data-sidebar='nav'
      {...props}
      className={cn(
        'relative flex max-w-full flex-col gap-0.5 overflow-x-hidden overflow-y-auto p-2 outline-none group-data-[collapsible=icon]:overflow-x-hidden',
        props.className,
      )}
    />
  )
}

const SidebarGroup = <T extends object>(props: NavigationTreeSectionProps<T> & { title?: string }) => {
  return (
    <NavigationTreeSection {...props} className={cn('flex flex-col gap-[inherit] not-first:mt-4', props.className)}>
      {props.title && (
        <NavigationTreeHeader className='line-clamp-1 px-2 py-1 text-xs font-medium text-muted-foreground group-data-[collapsible=icon]:hidden'>
          {props.title}
        </NavigationTreeHeader>
      )}
      <Collection items={props.items}>{props.children}</Collection>
    </NavigationTreeSection>
  )
}

const SidebarItem = (props: NavigationTreeItemProps) => {
  return (
    <NavigationTreeItem
      style={({ level }) => ({
        marginInlineStart: `calc((${level} - 1) * calc(var(--spacing) * 6))`,
      })}
      className={cn(
        'group current:bg-sidebar-accent current:text-sidebar-accent-foreground current:has-hover:bg-sidebar-accent/80 dark:current:has-hover:bg-sidebar-accent/90 relative flex items-center rounded-md text-sidebar-foreground [-webkit-tap-highlight-color:transparent] group-data-[collapsible=icon]:hidden group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:overflow-clip focus-visible:ring-2 focus-visible:ring-sidebar-ring disabled:opacity-50 has-hover:bg-sidebar-accent has-hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:data-[level=1]:flex',
        props.className,
      )}
      {...props}
    />
  )
}

const SidebarItemContent = (props: { children?: ReactNode }) => {
  return (
    <NavigationTreeItemContent>
      {({ level, hasChildItems, isExpanded }) => (
        <>
          {level > 1 && (
            <div className='absolute -left-2 h-8.5 w-px shrink-0 bg-sidebar-border group-data-[collapsible=icon]:w-0' />
          )}
          {props.children}
          {hasChildItems && (
            <AriaButton
              slot='chevron'
              className='mr-1.5 flex size-6 shrink-0 cursor-default items-center justify-center rounded-lg border-0 bg-transparent p-0 -outline-offset-2 [-webkit-tap-highlight-color:transparent] group-data-[collapsible=icon]:hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring'
            >
              <IconChevronRight
                aria-hidden
                data-expanded={isExpanded ? '' : undefined}
                className='size-4 transition-transform duration-200 ease-in-out data-expanded:rotate-90'
              />
            </AriaButton>
          )}
        </>
      )}
    </NavigationTreeItemContent>
  )
}

const SidebarLink = ({ className, ...props }: LinkProps & {}) => {
  const { isMobile, state, renderLink } = useSidebar()
  const comp = (
    <Link
      render={renderLink}
      className={cn(
        "relative flex h-8 w-full cursor-pointer items-center gap-2 rounded-lg p-2 text-sm whitespace-nowrap text-current no-underline outline-none group-data-[collapsible=icon]:w-8! group-data-[collapsible=icon]:overflow-hidden group-[:not([data-href])]:cursor-default [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
  if (state === 'collapsed' && !isMobile) {
    return (
      <Tooltip>
        {comp}
        <TooltipContent placement='end bottom' className='**:text-sm [&_svg]:size-4'>
          {props.children as ReactNode}
        </TooltipContent>
      </Tooltip>
    )
  }
  return comp
}

const SidebarItemAction = ({ className, ...props }: ButtonProps) => (
  <AriaButton
    className={cn(
      'mr-1.5 ml-auto flex aspect-square size-6 items-center justify-center rounded-md p-1 outline-hidden group-data-[collapsible=icon]:hidden hover:bg-sidebar hover:text-sidebar-foreground aria-expanded:bg-sidebar-accent aria-expanded:text-sidebar-accent-foreground [&>svg]:size-3.5 [&>svg]:shrink-0',
      className,
    )}
    data-sidebar='menu-action'
    data-slot='sidebar-menu-action'
    {...props}
  />
)

const SidebarItemBadge = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    className={cn(
      'ring-sidebar-background mr-1.5 ml-auto flex w-fit items-center justify-center rounded-md bg-sidebar-accent px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-sidebar-accent-foreground tabular-nums ring select-none group-data-[collapsible=icon]:hidden',
      className,
    )}
    data-sidebar='menu-badge'
    data-slot='sidebar-menu-badge'
    {...props}
  />
)

const SidebarItemSkeleton = ({
  className,
  showIcon = false,
  ...props
}: ComponentProps<'div'> & {
  showIcon?: boolean
}) => {
  // Random width between 50 to 90%.
  const [width] = useState(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  })

  return (
    <div
      className={cn('flex h-8 items-center gap-2 rounded-md px-2', className)}
      data-sidebar='menu-skeleton'
      data-slot='sidebar-menu-skeleton'
      {...props}
    >
      {showIcon && <Skeleton className='size-4 rounded-md' data-sidebar='menu-skeleton-icon' />}
      <Skeleton
        className='h-4 max-w-(--skeleton-width) flex-1'
        data-sidebar='menu-skeleton-text'
        style={
          {
            '--skeleton-width': width,
          } as CSSProperties
        }
      />
    </div>
  )
}

Sidebar.Content = SidebarContent
Sidebar.Nav = SidebarNav
Sidebar.Footer = SidebarFooter
Sidebar.Group = SidebarGroup
Sidebar.Header = SidebarHeader
Sidebar.Inset = SidebarInset
Sidebar.ItemAction = SidebarItemAction
Sidebar.ItemBadge = SidebarItemBadge
Sidebar.ItemSkeleton = SidebarItemSkeleton
Sidebar.Provider = SidebarProvider
Sidebar.Rail = SidebarRail
Sidebar.Separator = SidebarSeparator
Sidebar.Trigger = SidebarTrigger
Sidebar.Link = SidebarLink
Sidebar.Item = SidebarItem
Sidebar.ItemContent = SidebarItemContent

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarNav,
  SidebarInset,
  SidebarItemAction,
  SidebarItemBadge,
  SidebarLink,
  SidebarItemSkeleton,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
