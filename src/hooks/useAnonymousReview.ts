"use client"

// React hook for managing anonymous reviews
import { useState, useCallback } from "react"
import { Field } from "@midnight-ntwrk/compact-runtime"
import { generateReviewerHash, validateReview } from "../contracts/anonymous-review-client"

export interface UseAnonymousReviewState {
  isSubmitting: boolean
  error: string | null
  success: boolean
  reviewId: Field | null
}

export function useAnonymousReview() {
  const [state, setState] = useState<UseAnonymousReviewState>({
    isSubmitting: false,
    error: null,
    success: false,
    reviewId: null,
  })

  const submitReview = useCallback(async (content: string, rating: number, category: string, anonymousSeed: string) => {
    setState({ isSubmitting: true, error: null, success: false, reviewId: null })

    try {
      // Validate review data
      const validation = validateReview(content, rating, category)
      if (!validation.valid) {
        throw new Error(validation.errors.join(", "))
      }

      // Generate anonymous reviewer hash
      const reviewerHash = generateReviewerHash(anonymousSeed)

      // In production, this would call the actual contract
      // For now, we simulate the submission
      const reviewId = Field.from(Math.floor(Math.random() * 1000000))

      setState({
        isSubmitting: false,
        error: null,
        success: true,
        reviewId,
      })

      return reviewId
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to submit review"
      setState({
        isSubmitting: false,
        error: errorMessage,
        success: false,
        reviewId: null,
      })
      throw err
    }
  }, [])

  const resetState = useCallback(() => {
    setState({
      isSubmitting: false,
      error: null,
      success: false,
      reviewId: null,
    })
  }, [])

  return {
    ...state,
    submitReview,
    resetState,
  }
}
