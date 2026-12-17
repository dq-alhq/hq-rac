'use client'

import { IconChevronDown, IconForbid, IconRestore, IconTrash } from '@tabler/icons-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Menu } from '@/components/ui/menu'
import { toast } from '@/components/ui/toast'

export default () => {
  const [state, setState] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const closeDialog = () => setState(null)

  const executeAction = async (action: string) => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      closeDialog()
      toast(`${action.charAt(0).toUpperCase() + action.slice(1)} action executed!`)
    } finally {
      setLoading(false)
    }
  }

  const actionType = (t: string | null) => {
    switch (t) {
      case 'delete':
        return {
          title: 'Delete user',
          description: 'Are you sure you want to delete this item?',
          confirmText: 'Delete',
          action: () => executeAction(t),
        }
      case 'ban':
        return {
          title: 'Ban user',
          description: 'Are you sure you want to ban this user?',
          confirmText: 'Ban',
          action: () => executeAction(t),
        }
      case 'restore':
        return {
          title: 'Restore user',
          description: 'Are you sure you want to restore this user?',
          confirmText: 'Restore',
          action: () => executeAction(t),
        }
      default:
        return
    }
  }

  return (
    <>
      <Menu>
        <Button variant='outline' className='group'>
          Actions...
          <IconChevronDown className='group-pressed:rotate-180 decoration-200 transition-transform' />
        </Button>
        <Menu.Content>
          <Menu.Item onAction={() => setState('delete')}>
            <IconTrash />
            Delete
          </Menu.Item>
          <Menu.Item onAction={() => setState('ban')}>
            <IconForbid />
            Ban
          </Menu.Item>
          <Menu.Item onAction={() => setState('restore')}>
            <IconRestore />
            Restore
          </Menu.Item>
        </Menu.Content>
      </Menu>

      <Dialog.Content isOpen={state !== null} onOpenChange={closeDialog}>
        <Dialog.Header>
          <Dialog.Title>{actionType(state)?.title}</Dialog.Title>
          <Dialog.Description>{actionType(state)?.description}</Dialog.Description>
        </Dialog.Header>
        <Dialog.Footer>
          <Button slot='close' variant='secondary' className='min-w-24'>
            Cancel
          </Button>
          <Button
            aria-label={actionType(state)?.confirmText}
            autoFocus
            variant={state === 'ban' ? 'destructive' : 'primary'}
            isPending={loading}
            onPress={actionType(state)?.action}
          >
            {actionType(state)?.confirmText}
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </>
  )
}
