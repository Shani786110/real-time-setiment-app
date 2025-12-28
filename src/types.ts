export enum Sentiment {
  POSITIVE = 'positive',
  NEGATIVE = 'negative',
  NEUTRAL = 'neutral',
  ANXIOUS = 'anxious',
  EXCITED = 'excited',
  ANGRY = 'angry'
}

export interface Post {
  id: string;
  user: {
    name: string;
    handle: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  sentiment: Sentiment;
  score: number; // 0 to 1
  metadata: {
    entities: string[];
    topics: string[];
    reach: number;
  };
}

export interface AnalyticsSummary {
  totalAnalyzed: number;
  sentimentDistribution: {
    positive: number;
    negative: number;
    neutral: number;
  };
  trendingTopics: string[];
  averageEngagement: number;
}

export interface SentimentAnalysisResponse {
  sentiment: Sentiment;
  score: number;
  explanation: string;
  entities: string[];
  topics: string[];
}