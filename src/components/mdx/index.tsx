import type { ComponentProps } from 'react'

import { MDXContent } from '@content-collections/mdx/react'
import { IconAlertTriangle } from '@tabler/icons-react'

import {
  TypographyA,
  TypographyBlockquote,
  TypographyCode,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyOl,
  TypographyP,
  TypographySmall,
  TypographyTable,
  TypographyTbody,
  TypographyTd,
  TypographyTh,
  TypographyThead,
  TypographyTr,
  TypographyUl,
} from '@/components/mdx/typography'
import { Alert } from '@/components/ui/alert'

import { Figure } from './block-code'
import { CLI } from './cli'
import { Demo } from './demo'
import { Iframe } from './iframe'
import { Install } from './install'
import { Step, Steps } from './step'

export const mdxComponents = {
  h1: TypographyH1,
  h2: TypographyH2,
  h3: TypographyH3,
  h4: TypographyH4,
  a: TypographyA,
  p: TypographyP,
  ul: TypographyUl,
  ol: TypographyOl,
  table: TypographyTable,
  tr: TypographyTr,
  td: TypographyTd,
  th: TypographyTh,
  thead: TypographyThead,
  tbody: TypographyTbody,
  code: TypographyCode,
  blockquote: TypographyBlockquote,
  small: TypographySmall,
  figure: Figure,
  CLI: (props: any) => <CLI className='my-2' {...props} />,
  Install,
  Demo,
  Iframe,
  Steps,
  Step,
  Note: ({ children, ...props }: ComponentProps<typeof Alert>) => (
    <Alert {...props} className='my-2' variant='warning'>
      <IconAlertTriangle className='my-0.5 text-foreground!' />
      <Alert.Title>{children}</Alert.Title>
    </Alert>
  ),
}

export const MDX = (props: ComponentProps<typeof MDXContent>) => {
  return <MDXContent {...props} components={mdxComponents} />
}
