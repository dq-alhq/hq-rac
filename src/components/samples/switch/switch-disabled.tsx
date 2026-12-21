import { Switch } from '@/components/ui/switch'

export default () => {
  return (
    <div className='flex flex-col gap-2'>
      <Switch isDisabled value='profileVisible' name='pp' description='Allow others to see your profile.'>
        Public profile
      </Switch>
      <Switch value='searchEngineIndexing' name='se' description='Allow search engines to index your profile.'>
        Search engine indexing
      </Switch>
    </div>
  )
}
