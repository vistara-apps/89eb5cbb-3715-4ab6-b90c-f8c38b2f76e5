# SpendMirror 2.0

An AI-powered Base Mini App that helps users understand the emotional roots of their spending, share progress, and engage in gamified challenges for better financial habits.

## Features

- **AI Spending Analysis**: Leverages AI to identify emotional triggers and spending patterns
- **Personalized Interventions**: Tailored advice and strategies for better financial habits
- **Social Sharing**: Screenshot and share progress within the Base/Farcaster ecosystem
- **Gamified Challenges**: Individual and group challenges to build positive habits
- **Subscription Tiers**: Free and premium tiers with different feature sets

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via MiniKit)
- **AI**: OpenAI/OpenRouter integration
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd spendmirror-2.0
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key  
   - `OPENAI_API_KEY`: Your OpenAI/OpenRouter API key

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # App providers
├── components/            # React components
│   ├── NavHeader.tsx      # Navigation header
│   ├── InsightCard.tsx    # AI insight display
│   ├── ProgressChart.tsx  # Spending charts
│   ├── ChallengeCard.tsx  # Challenge display
│   └── ...               # Other components
├── lib/                   # Utilities and services
│   ├── types.ts          # TypeScript types
│   ├── utils.ts          # Utility functions
│   ├── constants.ts      # App constants
│   └── ai-service.ts     # AI integration
└── public/               # Static assets
```

## Key Components

### Data Models
- **User**: User profile and subscription info
- **SpendingEntry**: Individual spending records with AI analysis
- **Challenge**: Gamified habit-building challenges
- **UserChallenge**: User participation in challenges

### AI Features
- Emotional trigger identification
- Spending pattern analysis
- Personalized intervention suggestions
- Confidence scoring for insights

### Social Features
- Progress sharing via Farcaster frames
- Community challenges
- Achievement celebrations

## Deployment

This app is designed to be deployed as a Base Mini App. Ensure your deployment:

1. Serves the manifest at `/public/manifest.json`
2. Handles Farcaster frame requests
3. Implements proper CORS for Base App integration
4. Uses HTTPS in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
