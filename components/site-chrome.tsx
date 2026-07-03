'use client'

import { usePathname } from 'next/navigation'
import { SiteFooter, SiteHeader } from '@/components/site-header'

const STANDALONE_ROUTES = ['/xovera-npi']

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isStandalone = STANDALONE_ROUTES.some(route => pathname?.startsWith(route))

  if (isStandalone) {
    return <>{children}</>
  }

  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
