import { Tag, TagGroup } from '@/components/ui/tag-group'

export default () => {
  return (
    <TagGroup label='Categories' selectionMode='multiple'>
      <Tag>News</Tag>
      <Tag>Travel</Tag>
      <Tag>Gaming</Tag>
      <Tag>Shopping</Tag>
    </TagGroup>
  )
}
