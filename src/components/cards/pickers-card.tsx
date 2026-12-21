import { Combobox } from '@/components/ui/combobox'

import { Card } from '../ui/card'
import { Select } from '../ui/select'

export const PickersCard = () => {
  return (
    <Card>
      <Card.Content className='space-y-2'>
        <ComboboxField />
        <ComboboxMultiField />
        <SelectField />
        <SelectMultiField />
      </Card.Content>
    </Card>
  )
}

const distros = [
  { id: 'ubuntu', name: 'Ubuntu' },
  { id: 'debian', name: 'Debian' },
  { id: 'linux-mint', name: 'Linux Mint' },
  { id: 'fedora', name: 'Fedora' },
  { id: 'arch-linux', name: 'Arch Linux' },
  { id: 'manjaro', name: 'Manjaro' },
  { id: 'pop-os', name: 'Pop!_OS' },
  { id: 'zorin-os', name: 'Zorin OS' },
  { id: 'elementary-os', name: 'elementary OS' },
  { id: 'kali-linux', name: 'Kali Linux' },
  { id: 'linux-mint-debian-edition', name: 'LMDE' },
  { id: 'opensuse-leap', name: 'openSUSE Leap' },
  { id: 'opensuse-tumbleweed', name: 'openSUSE Tumbleweed' },
  { id: 'endeavouros', name: 'EndeavourOS' },
  { id: 'garuda-linux', name: 'Garuda Linux' },
  { id: 'rocky-linux', name: 'Rocky Linux' },
  { id: 'alma-linux', name: 'AlmaLinux' },
  { id: 'centos-stream', name: 'CentOS Stream' },
  { id: 'red-hat-enterprise-linux', name: 'Red Hat Enterprise Linux' },
  { id: 'alpine-linux', name: 'Alpine Linux' },
  { id: 'nixos', name: 'NixOS' },
  { id: 'void-linux', name: 'Void Linux' },
  { id: 'gentoo', name: 'Gentoo Linux' },
  { id: 'slackware', name: 'Slackware' },
  { id: 'mx-linux', name: 'MX Linux' },
  { id: 'anti-x', name: 'antiX' },
  { id: 'parrot-os', name: 'Parrot OS' },
  { id: 'tails', name: 'Tails' },
  { id: 'deepin', name: 'Deepin' },
  { id: 'raspberry-pi-os', name: 'Raspberry Pi OS' },
]

const ComboboxField = () => {
  return (
    <Combobox
      items={distros}
      label='Most Favorite Distro'
      placeholder='Select distros'
      selectionMode='single'
      defaultValue={'ubuntu'}
    >
      {(distro) => (
        <Combobox.Item key={distro.id} textValue={distro.name}>
          {distro.name}
        </Combobox.Item>
      )}
    </Combobox>
  )
}

const ComboboxMultiField = () => {
  return (
    <Combobox
      items={distros}
      label='Favorite Distros'
      placeholder='Select distros'
      selectionMode='multiple'
      defaultValue={['ubuntu', 'debian']}
    >
      {(distro) => (
        <Combobox.Item key={distro.id} textValue={distro.name}>
          {distro.name}
        </Combobox.Item>
      )}
    </Combobox>
  )
}

const SelectField = () => {
  return (
    <Select
      items={distros}
      label='Most Favorite Distro'
      placeholder='Select distros'
      selectionMode='single'
      defaultValue={'ubuntu'}
    >
      {(distro) => (
        <Select.Item key={distro.id} textValue={distro.name}>
          {distro.name}
        </Select.Item>
      )}
    </Select>
  )
}

const SelectMultiField = () => {
  return (
    <Select
      items={distros}
      label='Favorite Distros'
      placeholder='Select distros'
      selectionMode='multiple'
      defaultValue={['ubuntu', 'debian']}
    >
      {(distro) => (
        <Select.Item key={distro.id} textValue={distro.name}>
          {distro.name}
        </Select.Item>
      )}
    </Select>
  )
}
