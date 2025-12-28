
import React, { useState } from 'react';

interface TopicInputProps {
  topic: string;
  onSearch: (topic: string) => void;
  loading: boolean;
}

const TopicInput: React.FC<TopicInputProps> = ({ topic, onSearch, loading }) => {
  const [value, setValue] = useState(topic);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !loading) {
      onSearch(value.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <input 
        type="text" 
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={loading}
        placeholder="Enter topic to monitor..."
        className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all disabled:opacity-50"
      />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors">
        {loading ? (
          <i className="fa-solid fa-circle-notch fa-spin"></i>
        ) : (
          <i className="fa-solid fa-magnifying-glass"></i>
        )}
      </div>
      <button 
        type="submit" 
        disabled={loading || !value.trim()}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition-colors"
      >
        TRACK
      </button>
    </form>
  );
};

export default TopicInput;
