import { composeRenderProps } from 'react-aria-components/composeRenderProps'
import { twMerge, tv } from 'tailwind-variants'

export const focusRing = tv({
  base: 'outline outline-offset-2 outline-primary invalid:outline-destructive in-data-invalid:outline-destructive forced-colors:outline-[Highlight]',
  variants: {
    isFocusVisible: {
      false: 'outline-hidden',
      true: 'outline-2',
    },
  },
})

export const cx = <T>(className: string | ((v: T) => string) | undefined, tw: string): string | ((v: T) => string) =>
  composeRenderProps(className, (className) => twMerge(tw, className))
