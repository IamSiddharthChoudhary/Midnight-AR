"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"

interface Review {
  id: string
  rating: number
  timestamp: string
  isVerified: boolean
}

interface ReviewerStats {
  totalReviews: number
  averageRating: number
  trustScore: number
}

export function ReviewDisplay() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [stats, setStats] = useState<ReviewerStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In production, fetch from contract
    const mockReviews: Review[] = [
      {
        id: "1",
        rating: 5,
        timestamp: new Date().toISOString(),
        isVerified: true,
      },
      {
        id: "2",
        rating: 4,
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        isVerified: true,
      },
    ]

    const mockStats: ReviewerStats = {
      totalReviews: 2,
      averageRating: 4.5,
      trustScore: 85,
    }

    setReviews(mockReviews)
    setStats(mockStats)
    setLoading(false)
  }, [])

  if (loading) {
    return <div>Loading reviews...</div>
  }

  return (
    <div className="space-y-6">
      {/* Platform Statistics */}
      {stats && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Platform Statistics</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Total Reviews</p>
              <p className="text-2xl font-bold">{stats.totalReviews}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Average Rating</p>
              <p className="text-2xl font-bold">{stats.averageRating.toFixed(1)}/5</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Trust Score</p>
              <p className="text-2xl font-bold">{stats.trustScore}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Recent Reviews</h3>
        {reviews.map((review) => (
          <Card key={review.id} className="p-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < review.rating ? "text-yellow-400" : "text-gray-300"}>
                        ★
                      </span>
                    ))}
                  </div>
                  {review.isVerified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Verified</span>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-500">{new Date(review.timestamp).toLocaleDateString()}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
