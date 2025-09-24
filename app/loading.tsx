export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-warm-orange via-orange-400 to-warm-brown">
      <div className="glass-effect rounded-lg p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <p className="text-white text-lg">Preparing your culinary workspace...</p>
      </div>
    </div>
  );
}
