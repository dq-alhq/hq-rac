'use client'

import type { ReactNode } from 'react'

import { useState } from 'react'

import type { ColorSpace, Preset } from '@/types/themes'

import { useClipboard } from '@/hooks/use-clipboard'
import { generateThemeCode } from '@/lib/themes/generate-theme-code'

import { BlockCodeClient } from '../mdx/block-code-client'
import { CLI } from '../mdx/cli'
import { CopyButton } from '../mdx/copy-button'
import { Select } from '../ui/select'
import { Sheet } from '../ui/sheet'

const ThemeSnippet = ({ light, dark, children, name }: Preset & { name: string; children?: ReactNode }) => {
  const [colorFormat, setColorFormat] = useState<string>('oklch')

  const themeStyles: Preset = {
    light,
    dark,
  }

  const themeCSS = generateThemeCode(themeStyles, colorFormat as ColorSpace)

  const isPresetTheme = name !== 'custom'

  const { copy, copied } = useClipboard()

  return (
    <Sheet>
      {children}
      <Sheet.Content position='right'>
        <Sheet.Header>
          <Sheet.Title>Theme Variables</Sheet.Title>
          <Sheet.Description className='text-wrap'>
            Copy these CSS variables to use your theme in other projects.
          </Sheet.Description>
        </Sheet.Header>
        <Sheet.Body>
          {isPresetTheme && <CLI className='mb-4' command='add' items={[name]} />}
          <Select
            className='mb-2'
            label='Color'
            name='color'
            onChange={(v) => setColorFormat(v as string)}
            value={colorFormat}
          >
            <Select.Item id='oklch'>OKLCH</Select.Item>
            <Select.Item id='hsl'>HSL</Select.Item>
            <Select.Item id='rgb'>RGB</Select.Item>
            <Select.Item id='hex'>HEX</Select.Item>
          </Select>
          <BlockCodeClient code={themeCSS} title='app.css' />
        </Sheet.Body>
        <Sheet.Footer>
          <CopyButton isCopied={copied} onPress={() => copy(themeCSS)} size={'md'} variant={'outline'}>
            <span>Copy Theme</span>
          </CopyButton>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  )
}

export default ThemeSnippet
