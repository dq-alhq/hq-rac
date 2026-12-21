'use client'

import { TagGroup } from '@/components/ui/tag-group'

export default () => {
  return (
    <TagGroup label='Photo categories'>
      <TagGroup.Item href='https://en.wikipedia.org/wiki/Landscape_photography' target='_blank'>
        Landscape
      </TagGroup.Item>
      <TagGroup.Item href='https://en.wikipedia.org/wiki/Portrait_photography' target='_blank'>
        Portrait
      </TagGroup.Item>
      <TagGroup.Item href='https://en.wikipedia.org/wiki/Macro_photography' target='_blank'>
        Macro
      </TagGroup.Item>
      <TagGroup.Item href='https://en.wikipedia.org/wiki/Night_photography' target='_blank'>
        Night
      </TagGroup.Item>
      <TagGroup.Item href='https://en.wikipedia.org/wiki/Dualphotography' target='_blank'>
        Dual
      </TagGroup.Item>
      <TagGroup.Item href='https://en.wikipedia.org/wiki/Golden_hour_(photography)' target='_blank'>
        Golden Hour
      </TagGroup.Item>
    </TagGroup>
  )
}
