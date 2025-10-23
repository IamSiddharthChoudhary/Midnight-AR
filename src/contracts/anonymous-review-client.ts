import { Field, type Bool } from "@midnight-ntwrk/compact-runtime"

export interface ReviewMetadata {
  reviewId: Field
  timestamp: Field
  rating: Field
  isVerified: Bool
  responseCount: Field
}

export interface ReviewerReputation {
  totalReviews: Field
  averageRating: Field
  trustScore: Field
}

export interface AnonymousReviewClient {
  // Submit a review with private content
  submitReview(
    content: string,
    reviewerHash: Field,
    category: string,
    rating: number,
    verified: boolean,
  ): Promise<Field>

  // Retrieve public review metadata
  getReviewMetadata(reviewId: Field): Promise<ReviewMetadata>

  // Get anonymous reviewer reputation
  getReviewerReputation(reviewerHash: Field): Promise<ReviewerReputation>

  // Flag inappropriate content
  flagReview(reviewId: Field, reason: string): Promise<void>

  // Get platform statistics
  getPlatformStats(): Promise<{
    totalReviews: Field
    platformRating: Field
    nextReviewId: Field
  }>
}

// Helper function to generate anonymous reviewer hash
export function generateReviewerHash(seed: string): Field {
  // In production, use a proper hashing function
  // This creates a deterministic but anonymous identifier
  const hash = hashString(seed)
  return Field.from(hash)
}

// Hash function for creating anonymous identifiers
function hashString(input: string): bigint {
  let hash = 0n
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i)
    hash = (hash << 5n) - hash + BigInt(char)
    hash = hash & hash // Convert to 32-bit integer
  }
  return hash
}

// Validate review data
export function validateReview(
  content: string,
  rating: number,
  category: string,
): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!content || content.trim().length === 0) {
    errors.push("Review content cannot be empty")
  }

  if (content.length > 5000) {
    errors.push("Review content exceeds maximum length of 5000 characters")
  }

  if (rating < 1 || rating > 5 || !Number.isInteger(rating)) {
    errors.push("Rating must be an integer between 1 and 5")
  }

  if (!category || category.trim().length === 0) {
    errors.push("Category cannot be empty")
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
