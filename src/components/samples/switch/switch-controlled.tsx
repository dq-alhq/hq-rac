'use client'

import { useState } from 'react'

import { Switch } from '@/components/ui/switch'

export default () => {
  const [darkMode, setDarkMode] = useState(false)
  return (
    <div className='space-y-2'>
      <Switch isSelected={darkMode} onChange={setDarkMode} value='dark_mode' name='dark'>
        Dark mode
      </Switch>
      <p>Dark mode is {darkMode ? 'enabled' : 'disabled'}.</p>
    </div>
  )
}
