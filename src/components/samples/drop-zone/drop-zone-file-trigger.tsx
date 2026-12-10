import type { DropEvent } from '@react-types/shared'

import { IconPhoto } from '@tabler/icons-react'
import { useState } from 'react'
import { FileTrigger, isFileDropItem } from 'react-aria-components'

import { Button } from '@/components/ui/button'
import { DropZone } from '@/components/ui/drop-zone'

export default () => {
  const [droppedImage, setDroppedImage] = useState<string | undefined>(undefined)

  const onDropHandler = async (e: DropEvent) => {
    const item = e.items.filter(isFileDropItem).find((item) => item.type === 'image/jpeg' || item.type === 'image/png')
    if (item) {
      const file = await item.getFile()
      setDroppedImage(URL.createObjectURL(file))
    }
  }

  const onSelectHandler = async (e: any) => {
    if (e) {
      const files = Array.from([...e])
      const item = files[0]

      if (item) {
        setDroppedImage(URL.createObjectURL(item))
      }
    }
  }
  return (
    <DropZone
      getDropOperation={(types) => (types.has('image/jpeg') || types.has('image/png') ? 'copy' : 'cancel')}
      onDrop={onDropHandler}
    >
      {droppedImage ? (
        <img src={droppedImage} alt='Dropped' className='mx-auto max-h-40' />
      ) : (
        <div className='grid space-y-3'>
          <div className='mx-auto grid size-12 place-content-center rounded-full border bg-secondary/70 group-drop-target:border-primary/70 group-drop-target:bg-primary/20'>
            <IconPhoto className='size-5' />
          </div>
          <div className='flex justify-center'>
            <FileTrigger
              acceptedFileTypes={['image/png', 'image/jpeg']}
              allowsMultiple={false}
              onSelect={onSelectHandler}
            >
              <Button variant='outline' size='sm'>
                Upload a file
              </Button>
            </FileTrigger>
          </div>
          <p className='text-sm text-muted-foreground'>Or drag and drop PNG, JPG, GIF up to 10MB</p>
        </div>
      )}
      <input name='image' type='hidden' value={droppedImage ?? ''} />
    </DropZone>
  )
}
