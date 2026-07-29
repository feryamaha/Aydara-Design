interface ErrorStateError {
  message: string
  code?: string
}

interface ErrorStateProps {
  error: ErrorStateError
  onRetry?: () => void
  title?: string
}

export function ErrorState({ 
  error, 
  onRetry, 
  title = 'Ops! Algo deu errado' 
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4 text-center">
      <div className="text-ink text-5xl">⚠️</div>
      <h2 className="text-xl font-semibold text-neutral-900">{title}</h2>
      <p className="text-neutral-600 max-w-md">{error.message}</p>
      
      {error.code && (
        <p className="text-sm text-neutral-400">Código: {error.code}</p>
      )}
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-6 py-2 bg-ink text-white rounded-lg hover:bg-neutral-800 transition-colors"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}
