import { IconBrandGithub, IconBrandOpenai, IconChevronDown, IconMarkdown } from '@tabler/icons-react'
import { useState } from 'react'

import { IconBrandClaude, IconBrandGrok, IconBrandPerplexity } from '@/components/icons'
import { CopyButton } from '@/components/mdx/copy-button'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'
import { siteConfig as app } from '@/config/site'
import { useClipboard } from '@/hooks/use-clipboard'

import { Toolbar } from '../ui/toolbar'

function getPromptUrl(baseURL: string, url: string) {
  return `${baseURL}?q=${encodeURIComponent(
    `I'm currently reading the ${app.name} documentation at: ${url}\n\n` +
      `Please help me understand it thoroughly. ` +
      `Explain the key concepts, show practical examples, and be ready to help me debug or implement features based on this documentation.`,
  )}`
}

export function OpenIn({ url, page }: { url: string; page: string }) {
  const fullUrl = `${app.url}/${url}`
  const [pending, setPending] = useState(false)
  const llmUrl = `${fullUrl}.md`
  const { copy, copied } = useClipboard()

  async function getMarkdown() {
    setPending(true)

    try {
      const res = await fetch(llmUrl, { method: 'GET' })
      const text = res.ok ? await res.text() : page
      await copy(text)
    } finally {
      setPending(false)
    }
  }

  return (
    <Toolbar.Group>
      <CopyButton isCopied={copied} isPending={pending} onPress={getMarkdown} size='sm' variant='outline'>
        Copy page
      </CopyButton>
      <Menu placement='bottom end'>
        <Button size='icon-sm' variant='outline'>
          <IconChevronDown className='group-pressed:rotate-180 transition-transform' />
        </Button>
        <Menu.Content>
          <Menu.Item href={llmUrl} rel='noopener noreferrer' target='_blank'>
            <IconMarkdown />
            View as Markdown
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item href={getPromptUrl('https://grok.com', llmUrl)} rel='noopener noreferrer' target='_blank'>
            <IconBrandGrok />
            Open in Grok
          </Menu.Item>
          <Menu.Item href={getPromptUrl('https://chatgpt.com', llmUrl)} rel='noopener noreferrer' target='_blank'>
            <IconBrandOpenai />
            Open in ChatGPT
          </Menu.Item>
          <Menu.Item
            href={getPromptUrl('https://www.perplexity.ai/search/new', llmUrl)}
            rel='noopener noreferrer'
            target='_blank'
          >
            <IconBrandPerplexity />
            Open in Perplexity
          </Menu.Item>
          <Menu.Item href={getPromptUrl('https://claude.ai/new', llmUrl)} rel='noopener noreferrer' target='_blank'>
            <IconBrandClaude />
            Open in Claude
          </Menu.Item>
          <Menu.Item href={getPromptUrl('https://github.com', llmUrl)} rel='noopener noreferrer' target='_blank'>
            <IconBrandGithub />
            Open in GitHub
          </Menu.Item>
        </Menu.Content>
      </Menu>
    </Toolbar.Group>
  )
}
