import type { DropEvent } from '@react-types/shared'

import { IconMail, IconPhone, IconSend, IconUser } from '@tabler/icons-react'
import { IconPhoto } from '@tabler/icons-react'
import { useState } from 'react'
import { FileTrigger, isFileDropItem } from 'react-aria-components'

import { DropZone } from '@/components/ui/drop-zone'

import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Form, NumberField, PasswordField, TextareaField, TextField } from '../ui/field'

export const FieldsCard = () => {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const { email, username, password, phone, bio, website } = Object.fromEntries(formData.entries())
        alert(JSON.stringify({ email, username, password, phone, bio, website }))
      }}
    >
      <Card>
        <Card.Header>
          <Card.Title>Register</Card.Title>
          <Card.Description>Enter your details below to register.</Card.Description>
        </Card.Header>
        <Card.Content className='space-y-4'>
          <TextField
            isRequired
            name='email'
            prefix={<IconMail />}
            label='Email'
            placeholder='email@example.com'
            type='email'
            description='Enter your valid email'
          />
          <TextField
            isRequired
            name='username'
            prefix={<IconUser />}
            label='Username'
            placeholder='Enter your username'
          />
          <PasswordField isRequired name='password' label='Password' placeholder='Enter your password' />
          <NumberField
            formatOptions={{ style: 'decimal' }}
            name='phone'
            prefix={<IconPhone />}
            label='Phone'
            placeholder='Enter your phone number'
          />
          <TextareaField name='bio' label='Bio' placeholder='Tell us about yourself' />
          <TextField name='website' label='Website' placeholder='Enter your website' prefix='https://' suffix='.com' />
          <DropZoneField />
        </Card.Content>
        <Card.Footer className='justify-end'>
          <Button type='submit'>
            <IconSend />
            Submit
          </Button>
        </Card.Footer>
      </Card>
    </Form>
  )
}

const DropZoneField = () => {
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
          <div className='group-drop-target:border-primary/70 group-drop-target:bg-primary/20 mx-auto grid size-12 place-content-center rounded-full border bg-secondary/70'>
            <IconPhoto className='size-5' />
          </div>
          <div className='flex justify-center'>
            <FileTrigger
              acceptedFileTypes={['image/png', 'image/jpeg']}
              allowsMultiple={false}
              onSelect={onSelectHandler}
            >
              <Button variant='outline' size='sm'>
                Upload your photo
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
