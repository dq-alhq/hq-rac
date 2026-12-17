'use client'

import { Button } from '@/components/ui/button'
import { Combobox } from '@/components/ui/combobox'
import { Form } from '@/components/ui/field'

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'] as const

export default () => {
  return (
    <Form>
      <Combobox isDisabled aria-label='Framework'>
        {frameworks.map((item) => (
          <Combobox.Item key={item} id={item}>
            {item}
          </Combobox.Item>
        ))}
      </Combobox>
      <Button type='submit'>Submit</Button>
    </Form>
  )
}
