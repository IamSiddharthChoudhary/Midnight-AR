import type React from "react"
// Main page for the anonymous review system
import { ReviewForm } from "@/components/review-form"
import { ReviewDisplay } from "@/components/review-display"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Anonymous Review System</h1>
          <p className="text-lg text-slate-600">
            Share your honest feedback with complete privacy using Midnight's zero-knowledge proofs
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <ReviewForm />
          </div>

          {/* Stats Section */}
          <div className="lg:col-span-1">
            <ReviewDisplay />
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-2">🔒 Private Content</h3>
            <p className="text-sm text-gray-600">
              Your review text never touches the blockchain. Only metadata is public.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold mb-2">👤 Anonymous Identity</h3>
            <p className="text-sm text-gray-600">
              Build reputation without revealing your real identity through zero-knowledge proofs.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold mb-2">✓ Verifiable</h3>
            <p className="text-sm text-gray-600">
              All reviews are cryptographically verified without compromising privacy.
            </p>
          </Card>
        </div>
      </div>
    </main>
  )
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-lg shadow-md ${className}`}>{children}</div>
}
