import type { ComponentProps, ReactNode } from 'react'

import { IconCheck, IconCopy } from '@tabler/icons-react'

import { Button } from '@/components/ui/button'

interface CopyButtonProps extends ComponentProps<typeof Button> {
  isCopied?: boolean
}

export const CopyButton = ({ isCopied, children, ...props }: CopyButtonProps) => {
  return (
    <Button aria-label='Copy' size={props.size ?? 'icon-sm'} variant={props.variant ?? 'outline'} {...props}>
      {isCopied ? <IconCheck /> : <IconCopy />}
      {children as ReactNode}
    </Button>
  )
}
