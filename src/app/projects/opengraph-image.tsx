import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { projects } from '@/data/project'

export const alt = 'Projects by Javeria Batool'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Portfolio',
    title: `${projects.length}+ Projects`,
    description:
      'Agentic AI, automation and backend systems — the complete collection.',
    tags: ['Node.js', 'React', 'MongoDB', 'Full Stack'],
  })
}
