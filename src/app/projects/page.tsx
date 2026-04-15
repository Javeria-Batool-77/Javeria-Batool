import type { Metadata } from 'next'
import ProjectsClient from './ProjectsClient'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbSchema, projectListSchema } from '@/lib/jsonld'
import { projects } from '@/data/project'
import { SITE_NAME, OG_LOCALE, TWITTER_CARD_DEFAULT } from '@/lib/seo'

const description = `Browse ${projects.length}+ projects by ${SITE_NAME} — agentic AI, automation and backend systems. Each with the stack and a full write-up.`

export const metadata: Metadata = {
  title: 'Projects — Full-Stack Web Development Work',
  description,
  keywords: [
    `${SITE_NAME} projects`,
    'full stack projects',
    'web development projects',
    'Node.js projects',
    'React projects',
    'developer portfolio',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `Projects | ${SITE_NAME}`,
    description:
      'A complete collection of my work — agentic AI, automation and backend systems.',
    type: 'website',
    url: '/projects',
    siteName: SITE_NAME,
    locale: OG_LOCALE,
  },
  twitter: {
    card: TWITTER_CARD_DEFAULT,
    title: `Projects | ${SITE_NAME}`,
    description:
      'A complete collection of my work — agentic AI, automation and backend systems.',
  },
}

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectListSchema(projects)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
      <ProjectsClient />
    </>
  )
}
