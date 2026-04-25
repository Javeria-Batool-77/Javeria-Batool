import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Javeria Batool — AI Automation & Backend Engineer'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    title: 'Building Full Stack Experiences',
    description:
      'Software Engineering student building full-stack web applications with Node.js, Express, MongoDB and modern JavaScript frameworks.',
    tags: ['Node.js', 'React', 'MongoDB', 'Express.js', 'JavaScript'],
  })
}
