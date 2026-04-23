import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface Props {
  title: string
  subtitle?: string
  seeAllLink?: string
  seeAllLabel?: string
}

export default function SectionHeader({ title, subtitle, seeAllLink, seeAllLabel = 'See All' }: Props) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
      </div>
      {seeAllLink && (
        <Link
          to={seeAllLink}
          className="text-brand-500 text-sm font-semibold flex items-center gap-1 hover:underline flex-shrink-0"
        >
          {seeAllLabel}
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  )
}
