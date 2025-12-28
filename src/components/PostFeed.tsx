
import React from 'react';
import { Post, Sentiment } from '../types';

interface PostFeedProps {
  posts: Post[];
  onSelectPost: (post: Post) => void;
  selectedPostId?: string;
}

const PostFeed: React.FC<PostFeedProps> = ({ posts, onSelectPost, selectedPostId }) => {
  if (posts.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 p-8 space-y-4">
        <div className="w-12 h-12 border-2 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
        <p className="text-sm animate-pulse">Initializing Stream...</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-20">
      {posts.map((post) => (
        <div 
          key={post.id}
          onClick={() => onSelectPost(post)}
          className={`p-4 rounded-xl border cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] ${
            selectedPostId === post.id 
              ? 'bg-white/10 border-emerald-500/50 shadow-lg shadow-emerald-500/5' 
              : 'bg-white/5 border-white/5 hover:bg-white/[0.08]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <img src={post.user.avatar} className="w-6 h-6 rounded-full" alt="" />
              <span className="text-xs font-semibold text-slate-300 truncate max-w-[100px]">{post.user.handle}</span>
            </div>
            <span className="text-[10px] text-slate-500">{post.timestamp}</span>
          </div>
          
          <p className="text-sm text-slate-200 line-clamp-2 mb-3 leading-snug">
            {post.content}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
               <SentimentBadge sentiment={post.sentiment} />
            </div>
            <div className="flex items-center text-[10px] text-slate-500 space-x-2">
               <span><i className="fa-solid fa-heart mr-1"></i> {post.metadata.reach > 1000 ? `${(post.metadata.reach/1000).toFixed(1)}k` : post.metadata.reach}</span>
               <span className="bg-white/5 px-1.5 py-0.5 rounded text-blue-400 font-bold">{(post.score * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const SentimentBadge: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
  let styles = 'bg-slate-500/20 text-slate-400';
  let icon = 'fa-face-meh';

  if (sentiment === Sentiment.POSITIVE || sentiment === Sentiment.EXCITED) {
    styles = 'bg-emerald-500/20 text-emerald-400';
    icon = 'fa-face-smile';
  } else if (sentiment === Sentiment.NEGATIVE || sentiment === Sentiment.ANGRY) {
    styles = 'bg-red-500/20 text-red-400';
    icon = 'fa-face-frown';
  }

  return (
    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider flex items-center ${styles}`}>
      <i className={`fa-solid ${icon} mr-1`}></i>
      {sentiment}
    </span>
  );
};

export default PostFeed;
