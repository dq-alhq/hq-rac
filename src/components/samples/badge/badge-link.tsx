import { IconExternalLink } from '@tabler/icons-react'

import { Badge } from '@/components/ui/badge'

export default function BadgeAsLink() {
  return (
    <Badge render={(props) => <a {...props} href='#link' />}>
      Open Link <IconExternalLink />
    </Badge>
  )
}
