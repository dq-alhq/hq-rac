import { Empty } from '@/components/ui/empty'
import { SearchField } from '@/components/ui/field'

export default () => {
  return (
    <Empty>
      <Empty.Header>
        <Empty.Title>404 - Not Found</Empty.Title>
        <Empty.Description>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for what you need below.
        </Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <SearchField className='sm:w-3/4' placeholder='Try searching for pages...' />
        <Empty.Description>
          Need help? <a href='#contact'>Contact support</a>
        </Empty.Description>
      </Empty.Content>
    </Empty>
  )
}
