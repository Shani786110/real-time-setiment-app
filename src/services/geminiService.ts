import { GoogleGenerativeAI } from "@google/generative-ai";

// TODO: Replace with your actual API Key
const API_KEY = "YOUR_API_KEY_HERE"; 
const genAI = new GoogleGenerativeAI(API_KEY);

export const analyzePost = async (text: string) => {
  try {
    // Abhi ke liye ye dummy data return karega taake graphs chalne lagein
    const sentiments: ("positive" | "negative" | "neutral")[] = ['positive', 'negative', 'neutral'];
    return {
      sentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
      score: Math.random(),
      entities: ["AI", "Sentiment"],
      topics: ["Analysis", "Tech"]
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const simulateSocialStream = async (topic: string, count: number) => {
  const dummyPosts = [
    `I really think ${topic} is the future of technology!`,
    `Not sure about ${topic}, feels a bit overrated.`,
    `Just saw some news about ${topic}, looks promising.`,
    `Can anyone explain why ${topic} is trending?`,
    `${topic} is absolutely amazing, highly recommended!`
  ];
  return dummyPosts.slice(0, count);
};