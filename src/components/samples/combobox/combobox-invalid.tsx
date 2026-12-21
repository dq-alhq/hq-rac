'use client'

import { Combobox } from '@/components/ui/combobox'

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'] as const

export default () => {
  return (
    <Combobox isInvalid aria-label='Framework' label='Framework'>
      {frameworks.map((item) => (
        <Combobox.Item key={item} id={item}>
          {item}
        </Combobox.Item>
      ))}
    </Combobox>
  )
}
