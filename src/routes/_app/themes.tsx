import { createFileRoute } from '@tanstack/react-router'

import MenuSearchable from '@/components/samples/menu/menu-searchable'
import NavigationTreeDemo from '@/components/samples/navigation-tree/navigation-tree-demo'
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
      <h1 className='mb-2 max-w-xl text-2xl whitespace-nowrap lg:mb-6 lg:text-5xl'>
        <strong className='font-black text-foreground'>The</strong>
        <span className='font-semibold text-foreground/50'>mes</span>
      </h1>
      <p className='block max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-xl'>
        Create your own design system, build your preset visually, preview your choices.
      </p>
      <div className='relative container mx-auto w-full flex-auto scroll-fade border-x border-b bg-muted pb-4 dark:bg-background'></div>
      <div className='h-8' />
      <MenuSearchable />
      <NavigationTreeDemo />
    </>
  )
}
