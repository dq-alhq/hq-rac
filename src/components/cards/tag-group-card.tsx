import { Card } from '../ui/card'
import { TagGroup } from '../ui/tag-group'

export const TagGroupCard = () => {
  return (
    <Card>
      <Card.Content>
        <TagGroup label='Categories' selectionMode='multiple'>
          <TagGroup.Item>News</TagGroup.Item>
          <TagGroup.Item>Travel</TagGroup.Item>
          <TagGroup.Item>Gaming</TagGroup.Item>
          <TagGroup.Item>Shopping</TagGroup.Item>
          <TagGroup.Item>Study</TagGroup.Item>
        </TagGroup>
      </Card.Content>
    </Card>
  )
}
