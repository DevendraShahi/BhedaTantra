import Image from 'next/image'

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/logo.svg"
        alt="bhedatantra logo"
        width={40}
        height={40}
        className="w-10 h-10"
      />
      <span className="text-xl font-bold text-gray-900 dark:text-white">
        bhedatantra
      </span>
    </div>
  )
}