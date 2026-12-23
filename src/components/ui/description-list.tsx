import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { Fragment, type ComponentProps, type FragmentProps } from 'react'

const dlStyles = cva('grid w-full grid-cols-1 text-base/6 sm:grid-cols-[min(50%,--spacing(80))_auto] sm:text-sm/6', {
  variants: {
    variant: {
      xs: '**:text-xs **:[dd]:gap-1 **:[dd]:pt-0 **:[dd]:pb-0.5 sm:**:[dd]:py-0.5 **:[dt]:pt-0.5 sm:**:[dt]:py-0.5',
      sm: '**:text-sm **:[dd]:gap-1.5 **:[dd]:pt-0.5 **:[dd]:pb-1 sm:**:[dd]:py-1 **:[dt]:pt-1 sm:**:[dt]:py-1',
      md: '**:[dd]:gap-2 **:[dd]:pt-1 **:[dd]:pb-2 sm:**:[dd]:py-2 **:[dt]:pt-2 sm:**:[dt]:py-2',
    },
  },
  defaultVariants: {
    variant: 'md',
  },
})
const DL = ({ className, ref, variant = 'md', ...props }: ComponentProps<'dl'> & { variant?: 'xs' | 'sm' | 'md' }) => {
  return <dl ref={ref} className={dlStyles({ variant, className })} {...props} />
}

const ListItem = ({ term, details, ...props }: FragmentProps & { term: string; details: string }) => {
  return (
    <Fragment {...props}>
      <DT>{term}</DT>
      <DD>{details}</DD>
    </Fragment>
  )
}

const DT = ({ className, ref, ...props }: ComponentProps<'dt'>) => {
  return (
    <dt
      {...props}
      ref={ref}
      className={cn('col-start-1 border-t text-muted-foreground first:border-none', className)}
    />
  )
}

const DD = ({ className, ...props }: ComponentProps<'dd'>) => {
  return (
    <dd
      {...props}
      data-slot='description-details'
      className={cn('flex items-center gap-1.5 text-foreground sm:border-t sm:nth-2:border-none', className)}
    />
  )
}

DL.T = DT
DL.D = DD
DL.Item = ListItem

export { DL, ListItem }
