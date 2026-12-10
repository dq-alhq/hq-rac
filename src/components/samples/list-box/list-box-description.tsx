import { Description, Title } from '@/components/ui/field'
import { ListBox } from '@/components/ui/list-box'

export default () => {
  return (
    <ListBox aria-label='Permissions' selectionMode='single'>
      <ListBox.Item textValue='Read'>
        <Title>Read</Title>
        <Description>Read only</Description>
      </ListBox.Item>
      <ListBox.Item textValue='Write'>
        <Title>Write</Title>
        <Description>Read and write only</Description>
      </ListBox.Item>
      <ListBox.Item textValue='Admin'>
        <Title>Admin</Title>
        <Description>Full access</Description>
      </ListBox.Item>
    </ListBox>
  )
}
