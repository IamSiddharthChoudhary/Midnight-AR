"use client"

import type React from "react"

import { useState } from "react"
import { useAnonymousReview } from "@/hooks/useAnonymousReview"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function ReviewForm() {
  const [content, setContent] = useState("")
  const [rating, setRating] = useState(5)
  const [category, setCategory] = useState("general")
  const [anonymousSeed, setAnonymousSeed] = useState("")

  const { isSubmitting, error, success, reviewId, submitReview, resetState } = useAnonymousReview()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await submitReview(content, rating, category, anonymousSeed)
      setContent("")
      setRating(5)
      setCategory("general")
      setAnonymousSeed("")
    } catch (err) {
      console.error("Failed to submit review:", err)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Submit Anonymous Review</h2>

      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 rounded">
          <p className="text-green-800">✓ Review submitted successfully! Review ID: {reviewId?.toString()}</p>
          <Button onClick={resetState} variant="outline" className="mt-2 bg-transparent">
            Submit Another Review
          </Button>
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 rounded">
          <p className="text-red-800">✗ Error: {error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            disabled={isSubmitting}
          >
            <option value="general">General</option>
            <option value="product">Product</option>
            <option value="service">Service</option>
            <option value="experience">Experience</option>
          </select>
        </div>

        {/* Rating Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRating(r)}
                className={`px-4 py-2 rounded-md font-medium transition ${
                  rating === r ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
                disabled={isSubmitting}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Review Content */}
        <div>
          <label className="block text-sm font-medium mb-2">Your Review</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your honest feedback (max 5000 characters)..."
            className="w-full px-3 py-2 border rounded-md h-32 resize-none"
            maxLength={5000}
            disabled={isSubmitting}
          />
          <p className="text-xs text-gray-500 mt-1">{content.length}/5000 characters</p>
        </div>

        {/* Anonymous Seed */}
        <div>
          <label className="block text-sm font-medium mb-2">Anonymous Identifier (optional)</label>
          <input
            type="password"
            value={anonymousSeed}
            onChange={(e) => setAnonymousSeed(e.target.value)}
            placeholder="Enter a secret phrase to maintain reviewer identity"
            className="w-full px-3 py-2 border rounded-md"
            disabled={isSubmitting}
          />
          <p className="text-xs text-gray-500 mt-1">Use the same phrase to build your anonymous reputation</p>
        </div>

        {/* Submit Button */}
        <Button type="submit" disabled={isSubmitting || !content.trim()} className="w-full">
          {isSubmitting ? "Submitting..." : "Submit Anonymous Review"}
        </Button>
      </form>

      {/* Privacy Notice */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm text-blue-900">
          <strong>Privacy Notice:</strong> Your review content remains private and is never stored on-chain. Only the
          rating, timestamp, and verification status are public. Your reviewer identity is protected through
          zero-knowledge proofs.
        </p>
      </div>
    </Card>
  )
}
