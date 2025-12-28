import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { analyzePost, simulateSocialStream } from './services/geminiService';
import { Post, Sentiment, AnalyticsSummary } from './types';

// Components
import Header from './components/Header';
import PostFeed from './components/PostFeed';
import StatsOverview from './components/StatsOverview';
import TopicInput from './components/TopicInput';

const App: React.FC = () => {
  const [currentTopic, setCurrentTopic] = useState<string>('Artificial Intelligence');
  const [posts, setPosts] = useState<Post[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Stats state
  const [stats, setStats] = useState<AnalyticsSummary>({
    totalAnalyzed: 0,
    sentimentDistribution: { positive: 0, negative: 0, neutral: 0 },
    trendingTopics: [],
    averageEngagement: 0
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const addNewPost = useCallback(async (content: string) => {
    const analysis = await analyzePost(content);
    if (!analysis) return;

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      user: {
        name: `User_${Math.floor(Math.random() * 1000)}`,
        handle: `@handle_${Math.floor(Math.random() * 1000)}`,
        avatar: `https://picsum.photos/seed/${Math.random()}/100/100`
      },
      content,
      timestamp: new Date().toLocaleTimeString(),
      sentiment: analysis.sentiment,
      score: analysis.score,
      metadata: {
        entities: analysis.entities,
        topics: analysis.topics,
        reach: Math.floor(Math.random() * 5000)
      }
    };

    setPosts(prev => [newPost, ...prev].slice(0, 100));
    setStats(prev => {
      const dist = { ...prev.sentimentDistribution };
      if (analysis.sentiment === Sentiment.POSITIVE || analysis.sentiment === Sentiment.EXCITED) dist.positive++;
      else if (analysis.sentiment === Sentiment.NEGATIVE || analysis.sentiment === Sentiment.ANGRY) dist.negative++;
      else dist.neutral++;

      return {
        ...prev,
        totalAnalyzed: prev.totalAnalyzed + 1,
        sentimentDistribution: dist,
        trendingTopics: Array.from(new Set([...prev.trendingTopics, ...analysis.topics])).slice(-10)
      };
    });
  }, []);

  const handleTopicChange = async (topic: string) => {
    setCurrentTopic(topic);
    setPosts([]);
    setStats({
      totalAnalyzed: 0,
      sentimentDistribution: { positive: 0, negative: 0, neutral: 0 },
      trendingTopics: [],
      averageEngagement: 0
    });
    
    setIsAnalyzing(true);
    const simulatedPosts = await simulateSocialStream(topic, 5);
    for (const p of simulatedPosts) {
      await addNewPost(p);
    }
    setIsAnalyzing(false);
  };

  // Simulated Real-Time Feed
  useEffect(() => {
    const interval = setInterval(async () => {
      if (!isAnalyzing && posts.length > 0) {
        const stream = await simulateSocialStream(currentTopic, 1);
        if (stream.length > 0) {
          addNewPost(stream[0]);
        }
      }
    }, 15000); // New post every 15 seconds to simulate feed

    return () => clearInterval(interval);
  }, [currentTopic, isAnalyzing, posts.length, addNewPost]);

  // Initial data
  useEffect(() => {
    handleTopicChange(currentTopic);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col max-h-screen overflow-hidden">
      <Header />
      
      <main className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 lg:p-6">
        {/* Left Column: Feed */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col space-y-4 overflow-hidden">
          <TopicInput 
            topic={currentTopic} 
            onSearch={handleTopicChange} 
            loading={isAnalyzing} 
          />
          
          <div className="flex-1 overflow-hidden flex flex-col glass-effect rounded-2xl">
            <div className="p-4 border-b border-white/5 flex justify-between items-center">
              <h2 className="font-semibold text-lg flex items-center">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
                Live Stream
              </h2>
              <span className="text-xs text-slate-400 font-mono uppercase tracking-widest">{posts.length} Analyzed</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
              <PostFeed 
                posts={posts} 
                onSelectPost={setSelectedPost} 
                selectedPostId={selectedPost?.id} 
              />
            </div>
          </div>
        </div>

        {/* Center/Right Column: Analytics */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col space-y-4 overflow-y-auto lg:overflow-hidden custom-scrollbar">
          <StatsOverview stats={stats} />
          
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 h-full">
            <div className="xl:col-span-2 glass-effect rounded-2xl p-6 flex flex-col">
              <h3 className="text-lg font-medium mb-6 flex items-center justify-between">
                <span>Sentiment Dynamics</span>
                <span className="text-xs bg-white/10 px-2 py-1 rounded text-slate-400">Past {posts.length} units</span>
              </h3>
              <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={posts.slice().reverse()}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="timestamp" stroke="#475569" fontSize={10} hide />
                    <YAxis stroke="#475569" fontSize={10} domain={[0, 1]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-6 flex flex-col">
              <h3 className="text-lg font-medium mb-6">Sentiment Mix</h3>
              <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Positive', value: stats.sentimentDistribution.positive },
                        { name: 'Negative', value: stats.sentimentDistribution.negative },
                        { name: 'Neutral', value: stats.sentimentDistribution.neutral },
                      ]}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#10b981" />
                      <Cell fill="#ef4444" />
                      <Cell fill="#64748b" />
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mx-auto mb-1"></div>
                  <div className="text-slate-400">Positive</div>
                  <div className="font-bold">{stats.sentimentDistribution.positive}</div>
                </div>
                <div>
                  <div className="w-2 h-2 rounded-full bg-slate-500 mx-auto mb-1"></div>
                  <div className="text-slate-400">Neutral</div>
                  <div className="font-bold">{stats.sentimentDistribution.neutral}</div>
                </div>
                <div>
                  <div className="w-2 h-2 rounded-full bg-red-500 mx-auto mb-1"></div>
                  <div className="text-slate-400">Negative</div>
                  <div className="font-bold">{stats.sentimentDistribution.negative}</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Detailed Analysis View (Conditional) */}
          {selectedPost && (
            <div className="glass-effect rounded-2xl p-6 border-t-2 border-emerald-500 animate-in fade-in slide-in-from-bottom-4 duration-300">
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-4">
                    <img src={selectedPost.user.avatar} className="w-12 h-12 rounded-full ring-2 ring-emerald-500/20" />
                    <div>
                      <h4 className="font-bold">{selectedPost.user.name}</h4>
                      <p className="text-slate-400 text-sm">{selectedPost.user.handle}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedPost(null)} className="text-slate-500 hover:text-white transition-colors">
                    <i className="fa-solid fa-xmark text-xl"></i>
                  </button>
               </div>
               <p className="text-lg italic mb-6 leading-relaxed">"{selectedPost.content}"</p>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div>
                   <h5 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Primary Intent</h5>
                   <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                     selectedPost.sentiment === Sentiment.POSITIVE ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                     selectedPost.sentiment === Sentiment.NEGATIVE ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                     'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                   }`}>
                     {selectedPost.sentiment} ({(selectedPost.score * 100).toFixed(0)}%)
                   </span>
                 </div>
                 <div>
                   <h5 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Extracted Entities</h5>
                   <div className="flex flex-wrap gap-2">
                     {selectedPost.metadata.entities.map((e, idx) => (
                       <span key={idx} className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded text-[10px] border border-blue-500/10">
                         {e}
                       </span>
                     ))}
                   </div>
                 </div>
                 <div>
                   <h5 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Categorization</h5>
                   <div className="flex flex-wrap gap-2">
                     {selectedPost.metadata.topics.map((t, idx) => (
                       <span key={idx} className="bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded text-[10px] border border-purple-500/10">
                         #{t.replace(/\s+/g, '')}
                       </span>
                     ))}
                   </div>
                 </div>
               </div>
            </div>
          )}
        </div>
      </main>
      
      {/* Background decoration */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] pointer-events-none -z-10 rounded-full"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] pointer-events-none -z-10 rounded-full"></div>
    </div>
  );
};

export default App;
