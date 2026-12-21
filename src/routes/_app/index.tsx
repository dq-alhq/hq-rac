import {
  IconArrowDown,
  IconArrowRight,
  IconCheck,
  IconChevronDown,
  IconCommand,
  IconComponents,
  IconCursorText,
  IconKeyboard,
  IconPalette,
  IconSparkles,
  IconWand,
} from '@tabler/icons-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { Button, LinkButton } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  const [notifications, setNotifications] = useState(true)

  return (
    <div className='overflow-hidden'>
      <section className='relative border-b px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20 lg:px-12 lg:pt-28 lg:pb-24'>
        <div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden' aria-hidden='true'>
          <div className='absolute -top-44 left-1/2 size-136 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]' />
          <div className='absolute top-40 -right-48 size-96 rounded-full bg-primary/5 blur-[90px]' />
          <div className='absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent_75%)] bg-size-[72px_72px] opacity-25' />
        </div>

        <div className='mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12'>
          <div className='relative z-10'>
            <div className='mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur'>
              <IconSparkles className='size-3.5 text-primary' />
              <span>A component library for better products</span>
              <IconArrowRight className='size-3.5' />
            </div>

            <h1 className='max-w-2xl text-4xl leading-[1.08] font-semibold tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl'>
              UI that feels familiar.
              <span className='block text-muted-foreground'>Accessibility that goes further.</span>
            </h1>
            <p className='mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8'>
              Build polished, consistent interfaces with shadcn-style components, enhanced with accessible interactions
              from React Aria Components.
            </p>

            <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
              <LinkButton className='h-10 px-4' href='/docs'>
                Get started with the docs
                <IconArrowRight />
              </LinkButton>
              <LinkButton className='h-10 px-4' href='/themes' variant='outline'>
                <IconPalette />
                Explore themes
              </LinkButton>
            </div>

            <div className='mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground'>
              <span className='inline-flex items-center gap-1.5'>
                <IconCheck className='size-3.5 text-primary' /> React Aria Components
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <IconCheck className='size-3.5 text-primary' /> Tailwind CSS
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <IconCheck className='size-3.5 text-primary' /> Ready to customize
              </span>
            </div>
          </div>

          <div className='relative mx-auto w-full max-w-lg lg:ml-auto'>
            <div className='absolute -inset-6 rounded-[2rem] bg-primary/10 blur-2xl' aria-hidden='true' />
            <div className='relative overflow-hidden rounded-2xl border bg-card shadow-2xl shadow-foreground/10'>
              <div className='flex items-center justify-between border-b px-4 py-3'>
                <div className='flex items-center gap-2'>
                  <span className='size-2 rounded-full bg-muted-foreground/30' />
                  <span className='size-2 rounded-full bg-muted-foreground/30' />
                  <span className='size-2 rounded-full bg-muted-foreground/30' />
                </div>
                <span className='text-xs font-medium text-muted-foreground'>Components in context</span>
                <IconCommand className='size-4 text-muted-foreground' />
              </div>

              <div className='space-y-5 p-5 sm:p-7'>
                <div>
                  <p className='text-sm font-medium'>Notification preferences</p>
                  <p className='mt-1 text-xs text-muted-foreground'>Choose how you hear about the latest updates.</p>
                </div>

                <div className='rounded-xl border bg-background p-4'>
                  <div className='flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-3'>
                      <div className='flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                        <IconCursorText className='size-4' />
                      </div>
                      <div>
                        <p className='text-sm font-medium'>Product updates</p>
                        <p className='mt-0.5 text-xs text-muted-foreground'>New releases and features</p>
                      </div>
                    </div>
                    <Switch aria-label='Product updates' isSelected={notifications} onChange={setNotifications} />
                  </div>
                </div>

                <div className='space-y-2'>
                  <p className='text-xs font-medium text-muted-foreground'>Access level</p>
                  <Button className='h-10 w-full justify-between bg-background px-3 font-normal' variant='outline'>
                    <span className='flex items-center gap-2'>
                      <span className='size-2 rounded-full bg-primary' />
                      All updates
                    </span>
                    <IconChevronDown className='size-4 text-muted-foreground' />
                  </Button>
                </div>

                <div className='flex items-center justify-between border-t pt-4'>
                  <span className='text-xs text-muted-foreground'>Changes are saved automatically</span>
                  <Button className='h-8 px-3' size='sm'>
                    Done
                  </Button>
                </div>
              </div>
              <div className='flex items-center justify-between border-t bg-muted/30 px-5 py-3'>
                <span className='font-mono text-[11px] text-muted-foreground'>Button · Switch · Select</span>
                <span className='inline-flex items-center gap-1 text-[11px] text-primary'>
                  <IconCheck className='size-3' /> Keyboard accessible
                </span>
              </div>
            </div>
            <div className='absolute -bottom-5 -left-5 hidden items-center gap-2 rounded-xl border bg-card px-3 py-2.5 text-xs font-medium shadow-lg sm:flex'>
              <IconKeyboard className='size-4 text-primary' />
              Designed for every input method
            </div>
          </div>
        </div>
      </section>

      <section className='border-b px-5 py-5 sm:px-8 lg:px-12'>
        <div className='mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground sm:justify-between'>
          <span className='font-medium text-foreground/70'>A modern foundation for digital products</span>
          <span className='inline-flex items-center gap-2'>
            <IconComponents className='size-4' /> React components
          </span>
          <span className='inline-flex items-center gap-2'>
            <IconKeyboard className='size-4' /> Accessible interactions
          </span>
          <span className='inline-flex items-center gap-2'>
            <IconWand className='size-4' /> Flexible theming
          </span>
        </div>
      </section>

      <section className='px-5 py-16 sm:px-8 sm:py-20 lg:px-12'>
        <div className='mx-auto max-w-6xl'>
          <div className='flex flex-col justify-between gap-5 sm:flex-row sm:items-end'>
            <div className='max-w-xl'>
              <p className='text-xs font-semibold tracking-[0.16em] text-primary uppercase'>Built for your workflow</p>
              <h2 className='mt-3 text-2xl font-semibold tracking-tight sm:text-3xl'>
                More than just a pretty interface.
              </h2>
              <p className='mt-3 text-sm leading-6 text-muted-foreground sm:text-base'>
                A component foundation that helps teams build consistent interfaces without compromising control or user
                experience.
              </p>
            </div>
            <Link className='group inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground' to='/docs'>
              Explore all components
              <IconArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
            </Link>
          </div>

          <div className='mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
            <FeatureCard
              icon={<IconKeyboard />}
              title='Accessible from the start'
              description='Built on React Aria Components to support keyboard navigation, screen readers, and ARIA patterns.'
            />
            <FeatureCard
              icon={<IconPalette />}
              title='Themes that fit your brand'
              description='Customize colors and visuals, then explore theme ideas ready to make your own.'
            />
            <FeatureCard
              icon={<IconComponents />}
              title='A complete collection'
              description='From buttons and forms to navigation, overlays, tables, and data components.'
            />
            <FeatureCard
              icon={<IconWand />}
              title='Your code, your way'
              description='Use flexible shadcn-style patterns, understand the components, and customize them to fit your needs.'
            />
          </div>
        </div>
      </section>

      <section className='border-y bg-muted/30 px-5 py-14 sm:px-8 sm:py-16 lg:px-12'>
        <div className='mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center'>
          <div>
            <p className='text-xs font-semibold tracking-[0.16em] text-primary uppercase'>Start with what you need</p>
            <h2 className='mt-3 text-2xl font-semibold tracking-tight sm:text-3xl'>
              From individual elements to complete experiences.
            </h2>
            <p className='mt-3 max-w-lg text-sm leading-6 text-muted-foreground'>
              Find components for the patterns you're building, then bring them together into a cohesive product
              experience.
            </p>
            <LinkButton className='mt-6' href='/docs' variant='outline'>
              Browse the documentation <IconArrowRight />
            </LinkButton>
          </div>

          <div className='grid grid-cols-2 gap-3 sm:grid-cols-3'>
            {['Forms & fields', 'Buttons & actions', 'Navigation', 'Overlays', 'Data display', 'Date & time'].map(
              (category, index) => (
                <Link
                  className='group flex min-h-24 flex-col justify-between rounded-xl border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md'
                  key={category}
                  to='/docs'
                >
                  <span className='flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition group-hover:bg-primary/10 group-hover:text-primary'>
                    {index === 0 ? (
                      <IconCursorText className='size-4' />
                    ) : index === 1 ? (
                      <IconArrowRight className='size-4' />
                    ) : index === 2 ? (
                      <IconComponents className='size-4' />
                    ) : index === 3 ? (
                      <IconWand className='size-4' />
                    ) : index === 4 ? (
                      <IconCommand className='size-4' />
                    ) : (
                      <IconPalette className='size-4' />
                    )}
                  </span>
                  <span className='flex items-center justify-between text-sm font-medium'>
                    {category}
                    <IconArrowRight className='size-3.5 text-muted-foreground opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100' />
                  </span>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <section className='px-5 py-16 sm:px-8 sm:py-20 lg:px-12'>
        <div className='mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:p-9'>
          <div className='max-w-xl'>
            <div className='mb-3 flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary'>
              <IconSparkles className='size-4.5' />
            </div>
            <h2 className='text-xl font-semibold tracking-tight sm:text-2xl'>Ready to build better interfaces?</h2>
            <p className='mt-2 text-sm leading-6 text-muted-foreground'>
              Start with the docs, then tailor each component to your product's needs and identity.
            </p>
          </div>
          <div className='flex flex-wrap gap-3'>
            <LinkButton className='h-10 px-4' href='/docs'>
              Read the documentation <IconArrowRight />
            </LinkButton>
            <LinkButton className='h-10 px-4' href='/themes' variant='outline'>
              Explore themes <IconArrowDown />
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <article className='rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-md'>
      <div className='mb-4 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-4'>
        {icon}
      </div>
      <h3 className='text-sm font-semibold'>{title}</h3>
      <p className='mt-2 text-sm leading-6 text-muted-foreground'>{description}</p>
    </article>
  )
}
