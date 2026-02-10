import React from 'react';
import { X, MapPin, AlertTriangle, TrendingUp, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { nodeDetails } from '../data/mockData';

const NodeDetailsPanel = ({ node, onClose }) => {
  const details = nodeDetails[node.id] || {
    name: node.name,
    image: 'https://images.unsplash.com/photo-1661756977826-c66970f2a2cb?crop=entropy&cs=srgb&fm=jpg&q=85',
    capacity: 'N/A',
    currentLoad: 'N/A',
    avgProcessingTime: 'N/A',
    connectedNodes: 0,
    recentIncidents: 0,
    coordinates: `${node.lat}°, ${node.lon}°`,
  };

  const getRiskLevel = (score) => {
    if (score < 20) return { level: 'Low', color: 'text-green-400 bg-green-500/20' };
    if (score < 35) return { level: 'Medium', color: 'text-yellow-400 bg-yellow-500/20' };
    return { level: 'High', color: 'text-red-400 bg-red-500/20' };
  };

  const risk = getRiskLevel(node.riskScore);

  return (
    <div
      className="fixed right-0 top-0 h-full w-96 glass-card border-l border-zinc-800 animate-slide-in overflow-y-auto scrollbar-hide z-50"
      data-testid="node-details-panel"
    >
      {/* Header */}
      <div className="sticky top-0 bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-800 p-6 flex justify-between items-start">
        <div>
          <h2 className="text-xl font-heading font-bold" data-testid="node-name">{details.name}</h2>
          <p className="text-sm text-zinc-400 capitalize">{node.type}</p>
        </div>
        <Button
          data-testid="close-panel-btn"
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Image */}
      <div className="p-6">
        <div className="relative rounded-lg overflow-hidden mb-6">
          <img
            src={details.image}
            alt={details.name}
            className="w-full h-48 object-cover"
            data-testid="node-image"
          />
          <div className="absolute top-4 right-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${risk.color}`}
              data-testid="node-risk-badge"
            >
              {risk.level} Risk
            </span>
          </div>
        </div>

        {/* Risk Score */}
        <div className="glass-card rounded-lg p-4 mb-6" data-testid="risk-score-section">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-zinc-400">Risk Score</span>
            <AlertTriangle className={`w-4 h-4 ${risk.color.split(' ')[0]}`} />
          </div>
          <div className="flex items-end space-x-2">
            <span className="text-4xl font-mono font-bold" data-testid="risk-score-value">
              {node.riskScore}
            </span>
            <span className="text-zinc-500 mb-1">/100</span>
          </div>
          <div className="mt-3 w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full ${
                node.riskScore < 20 ? 'bg-green-500' :
                node.riskScore < 35 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${node.riskScore}%` }}
            ></div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="space-y-4">
          <div className="glass-card rounded-lg p-4" data-testid="node-details-grid">
            <h3 className="text-sm font-semibold mb-3 text-zinc-400">Node Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-zinc-400">Country</span>
                <span className="text-sm font-mono font-semibold">{node.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-zinc-400">Capacity</span>
                <span className="text-sm font-mono font-semibold">{details.capacity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-zinc-400">Current Load</span>
                <span className="text-sm font-mono font-semibold text-cyan-400">{details.currentLoad}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-zinc-400">Avg Processing</span>
                <span className="text-sm font-mono font-semibold">{details.avgProcessingTime}</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-lg p-4" data-testid="node-network-info">
            <h3 className="text-sm font-semibold mb-3 text-zinc-400">Network Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-zinc-400">Connected Nodes</span>
                <span className="text-sm font-mono font-semibold text-purple-400">{details.connectedNodes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-zinc-400">Recent Incidents</span>
                <span className="text-sm font-mono font-semibold text-red-400">{details.recentIncidents}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-zinc-400">Coordinates</span>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-zinc-400" />
                  <span className="text-xs font-mono text-zinc-400">{details.coordinates}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Trend */}
          <div className="glass-card rounded-lg p-4" data-testid="performance-trend">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-zinc-400">Performance Trend</h3>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <div className="flex items-end space-x-1 h-20">
              {[65, 72, 68, 75, 82, 79, 85].map((value, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-t"
                  style={{ height: `${value}%` }}
                ></div>
              ))}
            </div>
            <div className="text-xs text-zinc-500 mt-2 text-center">Last 7 days</div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button
              data-testid="view-full-report-btn"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-md"
            >
              View Full Report
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
            <Button
              data-testid="export-data-btn"
              variant="outline"
              className="w-full border-zinc-700 text-white hover:bg-zinc-800 rounded-md"
            >
              Export Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeDetailsPanel;