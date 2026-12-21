import { useDragAndDrop } from 'react-aria-components/useDragAndDrop'
import { useListData } from 'react-aria-components/useListData'

import { Text } from '@/components/ui/drop-zone'
import { Description } from '@/components/ui/field'
import { GridList, GridListItem } from '@/components/ui/grid-list'

const images = [
  {
    id: '8SXaMMWCTGc',
    title: 'A Ficus Lyrata Leaf in the sunlight (2/2) (IG: @clay.banks)',
    user: 'Clay Banks',
    image:
      'https://images.unsplash.com/photo-1580133318324-f2f76d987dd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNDA4NDh8MHwxfHRvcGljfHw2c01WalRMU2tlUXx8fHx8Mnx8MTczODM2NzE4M3w&ixlib=rb-4.0.3&q=80&w=400',
    width: 400,
    height: 600,
  },
  {
    id: 'pYjCqqDEOFo',
    title: 'beach of Italy',
    user: 'alan bajura',
    image:
      'https://images.unsplash.com/photo-1737100522891-e8946ac97fd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNDA4NDh8MHwxfHRvcGljfHw2c01WalRMU2tlUXx8fHx8Mnx8MTczODM2NzE4M3w&ixlib=rb-4.0.3&q=80&w=400',
    width: 400,
    height: 600,
  },
  {
    id: 'CF-2tl6MQj0',
    title: 'A winding road in the middle of a forest',
    user: 'Artem Stoliar',
    image:
      'https://images.unsplash.com/photo-1738249034651-1896f689be58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNDA4NDh8MHwxfHRvcGljfHw2c01WalRMU2tlUXx8fHx8Mnx8MTczODM2NzE4M3w&ixlib=rb-4.0.3&q=80&w=400',
    width: 400,
    height: 300,
  },
]

export const GridListCard = () => {
  const list = useListData({
    initialItems: images,
  })

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (_keys, items: typeof list.items) => items.map((item) => ({ 'text/plain': item.title })),
    onReorder(e) {
      if (e.target.dropPosition === 'before') {
        list.moveBefore(e.target.key, e.keys)
      } else if (e.target.dropPosition === 'after') {
        list.moveAfter(e.target.key, e.keys)
      }
    },
  })

  return (
    <GridList
      aria-label='Reorderable list'
      layout='grid'
      selectionMode='multiple'
      items={list.items}
      dragAndDropHooks={dragAndDropHooks}
    >
      {(image) => (
        <GridListItem textValue={image.title}>
          <img src={image.image} width={image.width} height={image.height} alt='' />
          <Text>{image.title}</Text>
          <Description>{image.user}</Description>
        </GridListItem>
      )}
    </GridList>
  )
}
