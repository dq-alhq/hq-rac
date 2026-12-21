import { createFileRoute } from '@tanstack/react-router'

import { AlertsCard } from '@/components/cards/alerts-card'
import { BadgesCard } from '@/components/cards/badges-card'
import { ButtonsCard } from '@/components/cards/buttons-card'
import { ControlsCard } from '@/components/cards/controls-card'
import { DateTimeCard } from '@/components/cards/date-time-card'
import { FieldsCard } from '@/components/cards/fields-card'
import { GridListCard } from '@/components/cards/grid-list-card'
import { ListBoxCard } from '@/components/cards/list-box-card'
import { NavCards } from '@/components/cards/nav-cards'
import { OverlaysCard } from '@/components/cards/overlays-card'
import { PickersCard } from '@/components/cards/pickers-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { TagGroupCard } from '@/components/cards/tag-group-card'
import { ToolbarCard } from '@/components/cards/toolbar-card'
import { BlockCodeClient } from '@/components/mdx/block-code-client'
import {
  TypographyBlockquote,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyOl,
  TypographyP,
} from '@/components/mdx/typography'
import { siteConfig } from '@/config/site'

export const Route = createFileRoute('/_app/themes')({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: `Themes | ${siteConfig.name}` },
      { name: 'description', content: 'Theme customization for HQ Base UI' },

      { property: 'og:title', content: `Themes | ${siteConfig.name}` },
      { property: 'og:description', content: 'Theme customization for HQ Base UI' },
    ],
  }),
})

function RouteComponent() {
  return (
    <>
      <div className='@container relative isolate overflow-hidden'>
        <div
          aria-hidden='true'
          className='absolute inset-x-0 -top-10 -z-10 hidden transform-gpu overflow-hidden blur-3xl sm:-top-56 sm:block'
        >
          <div
            className='from-info relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr to-primary opacity-10 sm:left-[calc(50%-30rem)] sm:w-288.75 dark:opacity-[0.17]'
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
        <svg
          aria-hidden='true'
          className='absolute inset-0 -z-10 container hidden h-full w-full mask-[radial-gradient(100%_100%_at_top_right,white,transparent)] stroke-muted sm:block'
        >
          <defs>
            <pattern
              height={200}
              id='0787a7c5-978c-4f66-83c7-11c213f99cb7'
              patternUnits='userSpaceOnUse'
              width={200}
              x='50%'
              y={-1}
            >
              <path d='M.5 200V.5H200' fill='none' />
            </pattern>
          </defs>
          <rect fill='url(#0787a7c5-978c-4f66-83c7-11c213f99cb7)' height='100%' strokeWidth={0} width='100%' />
        </svg>
        <div className='container border-b py-4 sm:py-6 lg:py-10'>
          <h1 className='mb-2 max-w-xl text-2xl whitespace-nowrap lg:mb-6 lg:text-5xl'>
            <strong className='font-black text-foreground'>The</strong>
            <span className='font-semibold text-foreground/50'>mes</span>
          </h1>
          <p className='block max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-xl'>
            Create your own design system, build your preset visually, preview your choices.
          </p>
        </div>
        <div className='relative z-50 mx-auto w-full max-w-none px-0 [--container-breakpoint:var(--breakpoint-xl)] [--container-padding:--spacing(4)] [--gap:--spacing(2)] xl:max-w-none min-[86rem]:[--container-padding:--spacing(0)]'>
          <div className='m-(--gap) mb-0 grid flex-1 gap-(--gap) rounded-lg border p-(--gap) lg:grid-cols-2'>
            <div className='-space-y-4'>
              <TypographyH1>Heading</TypographyH1>
              <TypographyH2>Heading 2</TypographyH2>
              <TypographyH3>Heading 3</TypographyH3>
              <TypographyOl className='list-decimal space-y-1 pl-5'>
                <li>First</li>
                <li>Second</li>
                <li>Third</li>
              </TypographyOl>
              <TypographyP>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam dolorum pariatur, culpa ea esse
                perspiciatis neque expedita vero exercitationem porro odio! Recusandae aspernatur at minus voluptate
                iste totam consequatur laborum, commodi facere, incidunt optio in?
              </TypographyP>
              <TypographyBlockquote>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, obcaecati minima ratione harum
                suscipit natus voluptatem nihil dolores molestiae ut?
              </TypographyBlockquote>
            </div>
            <div>
              <BlockCodeClient
                title='app.tsx'
                code={`"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Chat() {
  const [input, setInput] = React.useState("")
  const { messages, sendMessage, status } = useChat()

  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id}>
          {message.parts.map((part, index) =>
            part.type === "text" ? <p key={index}>{part.text}</p> : null
          )}
        </div>
      ))}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          sendMessage({ text: input })
          setInput("")
        }}
      >
        <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything" />
        <Button disabled={status !== "ready"}>Send</Button>
      </form>
    </div>
  )
}`}
              />
            </div>
          </div>
          <div className='columns-1 space-y-(--gap) gap-x-(--gap) bg-background p-(--gap) @2xl:columns-2 @4xl:columns-3 @7xl:columns-4'>
            <div className='space-y-(--gap)'>
              <ButtonsCard />
              <BadgesCard />
              <AlertsCard />
              <TagGroupCard />
              <OverlaysCard />
              <ListBoxCard />
              <GridListCard />
              <PickersCard />
              <ControlsCard />
              <FieldsCard />
              <DateTimeCard />
              <ProgressCard />
              <ToolbarCard />
              <NavCards />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
