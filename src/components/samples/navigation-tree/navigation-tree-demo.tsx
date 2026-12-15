import { IconDots, IconFolder, IconHome, IconPhoto, IconShare, IconVideo } from '@tabler/icons-react'

import { Autocomplete } from '@/components/ui/autocomplete'
import { Button } from '@/components/ui/button'
import { Nav } from '@/components/ui/navigation-tree'
import { SearchField } from '@/components/ui/search-field'

import { Link, Router } from './router'

export default () => {
  return (
    <Router defaultSelectedRoute='/photos'>
      {({ selectedRoute }) => (
        <>
          <Autocomplete>
            <SearchField />
            <Nav
              aria-label='Files'
              selectedRoute={selectedRoute}
              renderLink={(props) => <Link {...props} />}
              defaultExpandedKeys={['files']}
            >
              <Nav.Item id='home' href='/home' textValue='Home'>
                <Nav.Content>
                  <Nav.Link>
                    <IconHome />
                    Home
                  </Nav.Link>
                </Nav.Content>
              </Nav.Item>
              <Nav.Item id='files' href='/files' textValue='Files'>
                <Nav.Content>
                  <Nav.Link>
                    <IconFolder />
                    Files
                  </Nav.Link>
                  <Button variant='ghost' size='icon' aria-label='More options'>
                    <IconDots size={16} aria-hidden />
                  </Button>
                </Nav.Content>
                <Nav.Item id='photos' href='/photos' textValue='Photos'>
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
                <Nav.Item id='videos' href='/videos' textValue='Videos'>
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
                <Nav.Item id='food' href='/food' textValue='Food'>
                  <Nav.Content>
                    <Nav.Link>Food</Nav.Link>
                    <Button variant='ghost' size='icon' aria-label='More options'>
                      <IconDots size={16} aria-hidden />
                    </Button>
                  </Nav.Content>
                </Nav.Item>
                <Nav.Item id='drinks' href='/drinks' textValue='Drinks'>
                  <Nav.Content>
                    <Nav.Link>Drinks</Nav.Link>
                    <Button variant='ghost' size='icon' aria-label='More options'>
                      <IconDots size={16} aria-hidden />
                    </Button>
                  </Nav.Content>
                </Nav.Item>
              </Nav.Item>
              <Nav.Section title='Projects'>
                <Nav.Item href='/projects/apollo' textValue='Apollo'>
                  <Nav.Content>
                    <Nav.Link>Apollo</Nav.Link>
                  </Nav.Content>
                </Nav.Item>
                <Nav.Item href='/projects/gemini' textValue='Gemini'>
                  <Nav.Content>
                    <Nav.Link>Gemini</Nav.Link>
                  </Nav.Content>
                </Nav.Item>
              </Nav.Section>
            </Nav>
          </Autocomplete>
        </>
      )}
    </Router>
  )
}
