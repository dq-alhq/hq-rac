import { Tree } from '@/components/ui/tree'

export default () => {
  return (
    <Tree selectionMode='multiple' aria-label='Files'>
      <Tree.Item title='Documents'>
        <Tree.Item title='Project'>
          <Tree.Item title='Weekly Report' />
        </Tree.Item>
      </Tree.Item>
      <Tree.Item title='Photos'>
        <Tree.Item title='Image 1' />
        <Tree.Item title='Image 2' />
      </Tree.Item>
    </Tree>
  )
}
