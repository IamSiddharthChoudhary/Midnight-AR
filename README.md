# Anonymous Review System - Midnight Smart Contract

A privacy-preserving review system built on the Midnight blockchain using zero-knowledge proofs and the Compact smart contract language.

## Features

- **Private Review Content**: Review text remains off-chain and private
- **Anonymous Reviewer Identity**: Reviewers are identified by cryptographic hashes, not real identities
- **Public Metadata**: Ratings, timestamps, and verification status are publicly visible
- **Reputation System**: Anonymous reviewers can build trust scores without revealing identity
- **Zero-Knowledge Proofs**: All data is cryptographically verified without exposing sensitive information

## Architecture

### Smart Contract (Compact)

The `AnonymousReview` contract defines:

- **Public Ledger**: Stores review metadata (rating, timestamp, verification status)
- **Private Witnesses**: Review content known only to the reviewer
- **Reputation Tracking**: Anonymous reviewer trust scores based on review history
- **Platform Statistics**: Aggregated ratings and review counts

### Key Functions

- `submitReview()`: Submit a new anonymous review
- `getReviewMetadata()`: Retrieve public review information
- `getReviewerReputation()`: Get anonymous reviewer statistics
- `flagReview()`: Report inappropriate content
- `getPlatformStats()`: Get platform-wide statistics

## Privacy Model

1. **Reviewer Privacy**: Reviewers use a secret seed phrase to generate an anonymous identifier
2. **Content Privacy**: Review text is processed off-chain and never stored on-chain
3. **Selective Disclosure**: Only rating and verification status are revealed publicly
4. **Reputation Privacy**: Reviewer reputation is tied to anonymous hash, not identity

## Development Setup

### Prerequisites

- Node.js 18+
- Docker (for Midnight Proof Server)
- Compact compiler

### Installation

\`\`\`bash
# Install dependencies
npm install

# Set up Midnight development environment
docker-compose up -d

# Compile the smart contract
compact build contracts/anonymous-review.compact
\`\`\`

### Running the Application

\`\`\`bash
# Start development server
npm run dev

# Open http://localhost:3000
\`\`\`

## Smart Contract Deployment

\`\`\`bash
# Compile contract
compact build contracts/anonymous-review.compact

# Deploy to Midnight testnet
midnight deploy --contract anonymous-review.compact
\`\`\`

## Usage Example

\`\`\`typescript
import { useAnonymousReview } from '@/hooks/useAnonymousReview';

function MyComponent() {
  const { submitReview, isSubmitting, error } = useAnonymousReview();

  const handleSubmit = async () => {
    await submitReview(
      "Great product, highly recommend!",
      5,
      "product",
      "my-secret-seed-phrase"
    );
  };

  return <button onClick={handleSubmit}>Submit Review</button>;
}
\`\`\`

## Security Considerations

1. **Anonymous Seed**: Users should keep their seed phrase secure to maintain reviewer identity
2. **Content Moderation**: Flagged reviews trigger off-chain moderation workflows
3. **Rate Limiting**: Implement rate limiting to prevent spam
4. **Verification**: Verified reviews require additional proof of purchase or interaction

## Future Enhancements

- Multi-signature moderation for flagged reviews
- Reputation-based review weighting
- Encrypted review responses
- Cross-chain reputation portability
- DAO governance for platform rules

## Resources

- [Midnight Documentation](https://docs.midnight.network/)
- [Compact Language Guide](https://midnight.network/blog/compact-the-smart-contract-language-of-midnight)
- [Zero-Knowledge Proofs Explained](https://midnight.network/learn/)

## License

MIT
