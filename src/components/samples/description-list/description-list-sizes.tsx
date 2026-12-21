import { Card } from '@/components/ui/card'
import { DL } from '@/components/ui/description-list'

export default () => {
  return (
    <div className='w-full space-y-4'>
      <Card>
        <Card.Content>
          <DL variant='xs'>
            <DL.Item term='Invoice Number' details='INV-12345' />
            <DL.Item term='Invoice Date' details='September 21, 2024' />
            <DL.Item term='Due Date' details='October 21, 2024' />
            <DL.Item term='Customer Name' details='John Doe' />
            <DL.Item term='Total Amount' details='$1,250.00' />
            <DL.Item term='Status' details='Pending' />
          </DL>
        </Card.Content>
      </Card>

      <Card>
        <Card.Content>
          <DL variant='sm'>
            <DL.Item term='Invoice Number' details='INV-12345' />
            <DL.Item term='Invoice Date' details='September 21, 2024' />
            <DL.Item term='Due Date' details='October 21, 2024' />
            <DL.Item term='Customer Name' details='John Doe' />
            <DL.Item term='Total Amount' details='$1,250.00' />
            <DL.Item term='Status' details='Pending' />
          </DL>
        </Card.Content>
      </Card>

      <Card>
        <Card.Content>
          <DL variant='md'>
            <DL.Item term='Invoice Number' details='INV-12345' />
            <DL.Item term='Invoice Date' details='September 21, 2024' />
            <DL.Item term='Due Date' details='October 21, 2024' />
            <DL.Item term='Customer Name' details='John Doe' />
            <DL.Item term='Total Amount' details='$1,250.00' />
            <DL.Item term='Status' details='Pending' />
          </DL>
        </Card.Content>
      </Card>
    </div>
  )
}
