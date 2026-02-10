import React from 'react';
import { AlertTriangle, Cloud, Users, Wrench, TrendingDown, Clock, MapPin } from 'lucide-react';

const getDisruptionIcon = (type) => {
  switch (type) {
    case 'weather':
      return <Cloud className="w-5 h-5" />;
    case 'labor':
      return <Users className="w-5 h-5" />;
    case 'equipment':
      return <Wrench className="w-5 h-5" />;
    case 'geopolitical':
      return <TrendingDown className="w-5 h-5" />;
    default:
      return <AlertTriangle className="w-5 h-5" />;
  }
};

const getSeverityColor = (severity) => {
  switch (severity) {
    case 'high':
      return 'text-red-400 bg-red-500/10 border-red-500/30';
    case 'medium':
      return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
    case 'low':
      return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    default:
      return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/30';
  }
};

const getTimeAgo = (timestamp) => {
  const now = new Date();
  const then = new Date(timestamp);
  const diffInHours = Math.floor((now - then) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours === 1) return '1 hour ago';
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return '1 day ago';
  return `${diffInDays} days ago`;
};

const DisruptionFeed = ({ disruptions, fullView = false }) => {
  return (
    <div className="glass-card rounded-lg p-6" data-testid="disruption-feed">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-heading font-semibold">Active Disruptions</h3>
        <span className="text-xs text-zinc-400 font-mono">
          {disruptions.filter(d => d.status === 'active').length} active
        </span>
      </div>
      
      <div className="space-y-3">
        {disruptions.length === 0 && (
          <div className="text-center py-8 text-zinc-500" data-testid="no-disruptions">
            <AlertTriangle className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No active disruptions</p>
          </div>
        )}
        
        {disruptions.map((disruption) => (
          <div
            key={disruption.id}
            className={`glass-card rounded-lg p-4 border ${
              getSeverityColor(disruption.severity)
            } hover-lift`}
            data-testid={`disruption-${disruption.id}`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${
                disruption.severity === 'high' ? 'bg-red-500/20' :
                disruption.severity === 'medium' ? 'bg-yellow-500/20' :
                'bg-cyan-500/20'
              }`}>
                {getDisruptionIcon(disruption.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="font-semibold text-sm">{disruption.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    disruption.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                    disruption.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-cyan-500/20 text-cyan-400'
                  }`}>
                    {disruption.severity.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2 text-xs text-zinc-400 mb-2">
                  <MapPin className="w-3 h-3" />
                  <span>{disruption.location}</span>
                </div>
                
                {fullView && (
                  <p className="text-sm text-zinc-400 mb-2">
                    {disruption.description}
                  </p>
                )}
                
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1 text-zinc-500">
                    <Clock className="w-3 h-3" />
                    <span>{getTimeAgo(disruption.timestamp)}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full ${
                    disruption.status === 'active' ? 'bg-red-500/20 text-red-400' :
                    disruption.status === 'resolving' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-cyan-500/20 text-cyan-400'
                  }`}>
                    {disruption.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DisruptionFeed;