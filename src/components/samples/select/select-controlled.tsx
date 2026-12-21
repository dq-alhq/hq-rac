'use client'

import { useState } from 'react'

import { type Key, Select } from '@/components/ui/select'

const movies = [
  { id: 1, title: 'Inception' },
  { id: 2, title: 'The Dark Knight' },
  { id: 3, title: 'Interstellar' },
  { id: 4, title: 'The Matrix' },
  { id: 5, title: 'Pulp Fiction' },
]

export default () => {
  const [movie, setMovie] = useState<Key | null>('')
  return (
    <div className='space-y-4'>
      <Select label='Movie' items={movies} name='movie' onChange={setMovie} placeholder='Select a movie' value={movie}>
        {(item) => (
          <Select.Item id={item.id} textValue={item.title}>
            {item.title}
          </Select.Item>
        )}
      </Select>
      <p>
        You have selected: <strong>{movie}</strong>
      </p>
    </div>
  )
}
