'use client'

import { Button } from '@/components/ui/button'

export default () => {
  function onPress() {
    alert('Clicked')
  }

  return <Button onPress={onPress}>Click Me!</Button>
}
