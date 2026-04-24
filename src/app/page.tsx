import type { Metadata } from 'next'
import HomeClient from './HomeClient'
import JsonLd from '@/components/seo/JsonLd'
import { profilePageSchema } from '@/lib/jsonld'
import {
  SITE_URL,
  SITE_TITLE,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  OG_LOCALE,
  TWITTER_CARD_DEFAULT,
} from '@/lib/seo'

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: OG_LOCALE,
    firstName: 'Javeria',
    lastName: 'Batool',
    username: 'Javeria-Batool-77',
  },
  twitter: {
    card: TWITTER_CARD_DEFAULT,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

export default function Page() {
  return (
    <>
      <JsonLd data={profilePageSchema()} />
      <HomeClient />
    </>
  )
}
