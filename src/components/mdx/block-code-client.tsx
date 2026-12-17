import { IconDownload, IconTextWrap } from '@tabler/icons-react'
import { useState } from 'react'

import { CodeBlock } from '@/components/ui/code-block'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'

import { Button } from '../ui/button'
import { Toggle } from '../ui/toggle'
import { Toolbar } from '../ui/toolbar'
import { Tooltip } from '../ui/tooltip'

export const BlockCodeClient = ({ code, title }: { code: string; title: string }) => {
  const lines = useHighlightedCode(code, 'ts')
  const [wrap, setWrap] = useState<boolean>(false)

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <CodeBlock className='border shadow-sm'>
      <CodeBlock.Header>
        <CodeBlock.Actions>
          <Toolbar>
            <Tooltip>
              <Toggle aria-label='Wrap lines' size='icon-sm' aria-pressed={wrap} isSelected={wrap} onChange={setWrap}>
                <IconTextWrap />
              </Toggle>
              <Tooltip.Content>Wrap Lines</Tooltip.Content>
            </Tooltip>
            <Tooltip>
              <Button variant='outline' size='icon-sm' aria-label='Download' onPress={() => download(code, title)}>
                <IconDownload />
              </Button>
              <Tooltip.Content>Download</Tooltip.Content>
            </Tooltip>
            <Tooltip>
              <CodeBlock.CopyButton size='icon-sm' variant='outline' value={code} />
              <Tooltip.Content>Copy</Tooltip.Content>
            </Tooltip>
          </Toolbar>
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content className='h-[50vh]' lineNumbers wrap={wrap}>
        {lines.map((line, index) => (
          <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
        ))}
      </CodeBlock.Content>
    </CodeBlock>
  )
}
