import { useState } from 'react'

import { SearchField } from '@/components/ui/field'

export default () => {
  const [isSearching, setIsSearching] = useState(false)
  const onSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      setIsSearching(false)
    }, 3000)
  }
  return (
    <div className='flex w-full flex-col gap-2'>
      <SearchField label='Search' placeholder='Enter keywords' isPending={isSearching} onChange={onSearch} />

      <p>State</p>
      <SearchField isPending label='Pending' defaultValue='Pending Field' />
      <SearchField isReadOnly label='Readonly' defaultValue='Readonly Field' />
      <SearchField isInvalid label='Invalid' defaultValue='Invalid Field' errorMessage='This field is invalid' />
      <SearchField isDisabled label='Disabled' defaultValue='Disabled Field' />
    </div>
  )
}
