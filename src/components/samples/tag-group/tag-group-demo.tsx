import { TagGroup } from '@/components/ui/tag-group'

export default () => {
  return (
    <TagGroup label='Categories' selectionMode='multiple'>
      <TagGroup.Item>News</TagGroup.Item>
      <TagGroup.Item>Travel</TagGroup.Item>
      <TagGroup.Item>Gaming</TagGroup.Item>
      <TagGroup.Item>Shopping</TagGroup.Item>
      <TagGroup.Item>Study</TagGroup.Item>
    </TagGroup>
  )
}
