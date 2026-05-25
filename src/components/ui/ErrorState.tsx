interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({ message = 'Something went wrong.', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
      <div className="w-16 h-16 rounded-full border border-red-500/20 flex items-center justify-center">
        <svg className="w-7 h-7 text-red-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>
      <p className="text-white/40 text-sm">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 text-xs tracking-widest uppercase text-[#00b4d8]/60 hover:text-[#00b4d8] border border-[#00b4d8]/20 hover:border-[#00b4d8]/50 px-4 py-2 rounded-lg transition-all duration-200"
        >
          Retry
        </button>
      )}
    </div>
  );
}
