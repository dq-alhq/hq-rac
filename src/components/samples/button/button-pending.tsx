import { IconDeviceFloppy } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

export default () => {
  const [isSaving, setIsSaving] = useState(false)
  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
    }, 2000)
  }
  return (
    <div className='flex flex-wrap gap-2'>
      <Button isPending={isSaving} onPress={handleSave}>
        <IconDeviceFloppy />
        {isSaving ? 'Saving...' : 'Save'}
      </Button>
    </div>
  )
}
