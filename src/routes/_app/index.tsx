import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className='grid gap-4'>
      <CodeBlockDemo />
    </div>
  )
}

import { IconDownload, IconTextWrap } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
} from '@/components/ui/code-block'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'

const code = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    system: "You are a helpful assistant. Answer in one short paragraph.",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`

function download(value: string, filename: string) {
  const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function CodeBlockDemo() {
  const [wrap, setWrap] = useState(false)
  const lines = useHighlightedCode(code, 'ts')

  return (
    <div className='w-full max-w-lg p-4'>
      <CodeBlock>
        <CodeBlockHeader>
          {/* <CodeBlockTitle>
            <FileIcon lang='css' />
            app/api/chat/route.ts
          </CodeBlockTitle> */}
          <CodeBlockActions>
            <Button
              variant='ghost'
              size='icon-xs'
              aria-label='Wrap lines'
              aria-pressed={wrap}
              className='aria-pressed:text-foreground'
              onPress={() => setWrap(!wrap)}
            >
              <IconTextWrap />
            </Button>
            <Button variant='ghost' size='icon-xs' aria-label='Download' onPress={() => download(code, 'route.ts')}>
              <IconDownload />
            </Button>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent wrap={wrap} lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index} variant={index >= 5 && index <= 9 ? 'highlighted' : 'default'}>
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  )
}
