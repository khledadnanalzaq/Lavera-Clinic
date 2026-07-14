export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-cream border-t-primary animate-spin" />
        <p className="text-text-light text-sm">Loading...</p>
      </div>
    </div>
  )
}
