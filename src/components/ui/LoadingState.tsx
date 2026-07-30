import type { LoadingStateProps } from '@/types/components/loading-state.types'
import { Icon } from '@/scripts/Icon'

export function LoadingState({ message = 'Carregando...' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4">
      <div className="relative flex h-12 w-12 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-primary-100 animate-pulse" />
        <Icon
          name="iconFaviconDental"
          className="animate-spin [animation-duration:1.4s] [animation-timing-function:linear]"
          size={32}
        />
      </div>
      <p className="text-gray-600">{message}</p>
    </div>
  )
}
