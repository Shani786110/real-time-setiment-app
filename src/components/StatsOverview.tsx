
import React from 'react';
import { AnalyticsSummary } from '../types';

interface StatsOverviewProps {
  stats: AnalyticsSummary;
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard 
        label="Total Analyzed" 
        value={stats.totalAnalyzed.toString()} 
        icon="fa-microchip" 
        color="text-blue-500" 
      />
      <StatCard 
        label="Avg Confidence" 
        value="94.2%" 
        icon="fa-bullseye" 
        color="text-emerald-500" 
      />
      <StatCard 
        label="Topics Identified" 
        value={stats.trendingTopics.length.toString()} 
        icon="fa-tags" 
        color="text-purple-500" 
      />
      <StatCard 
        label="Network Latency" 
        value="124ms" 
        icon="fa-bolt" 
        color="text-amber-500" 
      />
    </div>
  );
};

const StatCard: React.FC<{ label: string, value: string, icon: string, color: string }> = ({ label, value, icon, color }) => {
  return (
    <div className="glass-effect p-4 rounded-2xl flex items-center space-x-4">
      <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${color}`}>
        <i className={`fa-solid ${icon} text-lg`}></i>
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className="text-xl font-bold text-white tracking-tight">{value}</p>
      </div>
    </div>
  );
};

export default StatsOverview;
