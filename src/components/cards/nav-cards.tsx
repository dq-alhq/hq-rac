import { IconDots, IconFolder, IconHome, IconPhoto, IconShare, IconVideo } from '@tabler/icons-react'

import { Button } from '../ui/button'
import { Nav } from '../ui/navigation-tree'

export const NavCards = () => {
  return (
    <Nav aria-label='Files' defaultExpandedKeys={['files']}>
      <Nav.Item id='home' href='#' textValue='Home'>
        <Nav.Content>
          <Nav.Link>
            <IconHome />
            Home
          </Nav.Link>
        </Nav.Content>
      </Nav.Item>
      <Nav.Item id='files' href='#' textValue='Files'>
        <Nav.Content>
          <Nav.Link>
            <IconFolder />
            Files
          </Nav.Link>
          <Button variant='ghost' size='icon' aria-label='More options'>
            <IconDots size={16} aria-hidden />
          </Button>
        </Nav.Content>
        <Nav.Item id='photos' href='#' textValue='Photos'>
          <Nav.Content>
            <Nav.Link>
              <IconPhoto />
              Photos
            </Nav.Link>
            <Button variant='ghost' size='icon' aria-label='More options'>
              <IconDots size={16} aria-hidden />
            </Button>
          </Nav.Content>
        </Nav.Item>
        <Nav.Item id='videos' href='#' textValue='Videos'>
          <Nav.Content>
            <Nav.Link>
              <IconVideo />
              Videos
            </Nav.Link>
            <Button variant='ghost' size='icon' aria-label='More options'>
              <IconDots size={16} aria-hidden />
            </Button>
          </Nav.Content>
        </Nav.Item>
      </Nav.Item>
      <Nav.Item id='shared' textValue='Shared'>
        <Nav.Content>
          <Nav.Link>
            <IconShare />
            Shared
          </Nav.Link>
          <Button variant='ghost' size='icon' aria-label='More options'>
            <IconDots size={16} aria-hidden />
          </Button>
        </Nav.Content>
        <Nav.Item id='food' href='#' textValue='Food'>
          <Nav.Content>
            <Nav.Link>Food</Nav.Link>
            <Button variant='ghost' size='icon' aria-label='More options'>
              <IconDots size={16} aria-hidden />
            </Button>
          </Nav.Content>
        </Nav.Item>
        <Nav.Item id='drinks' href='#' textValue='Drinks'>
          <Nav.Content>
            <Nav.Link>Drinks</Nav.Link>
            <Button variant='ghost' size='icon' aria-label='More options'>
              <IconDots size={16} aria-hidden />
            </Button>
          </Nav.Content>
        </Nav.Item>
      </Nav.Item>
      <Nav.Section title='Projects'>
        <Nav.Item href='#' textValue='Apollo'>
          <Nav.Content>
            <Nav.Link>Apollo</Nav.Link>
          </Nav.Content>
        </Nav.Item>
        <Nav.Item href='#' textValue='Gemini'>
          <Nav.Content>
            <Nav.Link>Gemini</Nav.Link>
          </Nav.Content>
        </Nav.Item>
      </Nav.Section>
    </Nav>
  )
}
