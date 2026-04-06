import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <span className="font-serif text-8xl text-sandy-edge">404</span>
        <h1 className="font-serif text-2xl text-nantucket-slate mt-4 mb-3">
          Page Not Found
        </h1>
        <p className="text-warm-gray mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button href="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </div>
  )
}
