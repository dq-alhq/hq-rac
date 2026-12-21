'use client'

import { Select } from '@/components/ui/select'

export const cocktails = [
  { id: 1, name: 'Negroni' },
  { id: 2, name: 'Old Fashioned' },
  { id: 3, name: 'Margarita' },
  { id: 4, name: 'Espresso Martini' },
  { id: 5, name: 'Paloma' },
  { id: 6, name: 'Mai Tai' },
  { id: 7, name: 'Manhattan' },
  { id: 8, name: 'Cosmopolitan' },
  { id: 9, name: 'Daiquiri' },
  { id: 10, name: 'Whiskey Sour' },
]

export default () => {
  return (
    <Select label='Cocktail' aria-label='Cocktails' placeholder='Choose your cocktail' items={cocktails}>
      {(item) => (
        <Select.Item id={item.id} textValue={item.name}>
          {item.name}
        </Select.Item>
      )}
    </Select>
  )
}
