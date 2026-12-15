import { Tree, TreeItem } from '@/components/ui/tree'

export default () => {
  return (
    <Tree selectionMode='multiple' aria-label='Files'>
      <TreeItem title='Documents'>
        <TreeItem title='Project'>
          <TreeItem title='Weekly Report' />
        </TreeItem>
      </TreeItem>
      <TreeItem title='Photos'>
        <TreeItem title='Image 1' />
        <TreeItem title='Image 2' />
      </TreeItem>
    </Tree>
  )
}
