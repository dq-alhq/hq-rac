import { useHighlightedCode } from '@/hooks/use-highlighted-code'

import { CodeBlock, CodeBlockActions } from '../ui/code-block'
import { FileIcon } from './file-icon'

export const BlockCodeClient = ({ code, title }: { code: string; title: string }) => {
  const lines = useHighlightedCode(code, 'ts')
  return (
    <CodeBlock className='h-full'>
      <CodeBlock.Header>
        <CodeBlock.Title>
          <FileIcon lang={title.split('.').pop() ?? 'ts'} />
          {title}
        </CodeBlock.Title>
        <CodeBlockActions>
          <CodeBlock.CopyButton value={code} />
        </CodeBlockActions>
      </CodeBlock.Header>
      <CodeBlock.Content className='max-h-[50vh] min-h-full' wrap lineNumbers>
        {lines.map((line, index) => (
          <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
        ))}
      </CodeBlock.Content>
    </CodeBlock>
  )
}
