import { Button } from '@/components/ui/button'
import { Sheet } from '@/components/ui/sheet'

const positions = ['', 'top', '', 'start', 'center', 'end', '', 'bottom', ''] as const

export default () => {
  return (
    <>
      <div className='grid size-fit grid-cols-3 gap-0.5'>
        {positions.map((position, index) =>
          position ? (
            <Sheet key={index}>
              <Button size='icon-sm' />
              <Sheet.Content position={position}>
                <Sheet.Header>
                  <Sheet.Title>{position}</Sheet.Title>
                  <Sheet.Description>The sheet. is positioned at {position}.</Sheet.Description>
                </Sheet.Header>
                <Sheet.Body>
                  <Sheet key={index}>
                    <Button>Open Second Sheet</Button>
                    <Sheet.Content position={position}>
                      <Sheet.Header>
                        <Sheet.Title>{position}</Sheet.Title>
                        <Sheet.Description>The sheet. is positioned at {position}.</Sheet.Description>
                      </Sheet.Header>
                      <Sheet.Footer>
                        <Button slot='close' variant='secondary'>
                          Close
                        </Button>
                      </Sheet.Footer>
                    </Sheet.Content>
                  </Sheet>
                </Sheet.Body>
                <Sheet.Footer>
                  <Button slot='close' variant='secondary'>
                    Close
                  </Button>
                </Sheet.Footer>
              </Sheet.Content>
            </Sheet>
          ) : (
            <div key={index} />
          ),
        )}
      </div>
    </>
  )
}
