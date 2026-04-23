interface Props {
  rating: number
  count?: number
  size?: 'sm' | 'md' | 'lg'
}

export default function RatingBadge({ rating, count, size = 'md' }: Props) {
  const sizeMap = {
    sm: 'text-[11px] px-1.5 py-0.5',
    md: 'text-xs px-2 py-0.5',
    lg: 'text-sm px-2.5 py-1',
  }
  return (
    <div className="flex items-center gap-2">
      <span className={`bg-emerald-600 text-white font-semibold rounded flex items-center gap-1 ${sizeMap[size]}`}>
        ⭐ {rating}
      </span>
      {count !== undefined && (
        <span className={`text-gray-400 ${size === 'lg' ? 'text-sm' : 'text-xs'}`}>
          {count.toLocaleString()} ratings
        </span>
      )}
    </div>
  )
}
