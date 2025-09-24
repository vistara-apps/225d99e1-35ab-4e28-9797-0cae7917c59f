'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-warm-orange via-orange-400 to-warm-brown">
      <div className="glass-effect rounded-lg p-8 text-center max-w-md">
        <h2 className="text-2xl font-bold text-white mb-4">
          Oops! Something went wrong in the kitchen
        </h2>
        <p className="text-white/80 mb-6">
          We encountered an error while preparing your samples. Let's try again!
        </p>
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
