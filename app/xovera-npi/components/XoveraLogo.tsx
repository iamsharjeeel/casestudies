import Image from 'next/image'

interface XoveraLogoProps {
  size?: 'sm' | 'md'
  className?: string
}

export default function XoveraLogo({ size = 'md', className = '' }: XoveraLogoProps) {
  const iconSize = size === 'sm' ? 16 : 20
  const textClass = size === 'sm' ? 'text-base' : 'text-lg'

  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/brand/voxility-icon.svg"
        alt=""
        width={iconSize}
        height={iconSize}
        className="shrink-0"
        aria-hidden="true"
      />
      <span className={`font-bold text-[#111111] tracking-tight ${textClass}`}>Xovera</span>
    </span>
  )
}
