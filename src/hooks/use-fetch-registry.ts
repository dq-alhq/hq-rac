import type { RegistryItem } from 'shadcn/schema'

import useSWR from 'swr'

import { siteConfig } from '@/config/site'
import { fetcher } from '@/lib/fetcher'

export const useRegistry = (component: string) => {
  const { data, error, isLoading } = useSWR<RegistryItem>(`${siteConfig.url}/r/${component}.json`, fetcher, {
    dedupingInterval: 60000,
    revalidateOnFocus: false,
  })
  return { registry: data, isError: error, isLoading }
}
