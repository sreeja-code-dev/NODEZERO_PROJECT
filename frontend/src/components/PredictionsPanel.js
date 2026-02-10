import React from 'react';
import { Brain, TrendingUp, AlertCircle, Lightbulb, ChevronRight } from 'lucide-react';
import { predictionInsights } from '../data/mockData';

const PredictionsPanel = () => {
  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'medium':
        return <TrendingUp className="w-5 h-5 text-yellow-400" />;
      case 'low':
        return <Lightbulb className="w-5 h-5 text-cyan-400" />;
      default:
        return <Brain className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'border-red-500/30 bg-red-500/5';
      case 'medium':
        return 'border-yellow-500/30 bg-yellow-500/5';
      case 'low':
        return 'border-cyan-500/30 bg-cyan-500/5';
      default:
        return 'border-zinc-500/30 bg-zinc-500/5';
    }
  };

  return (
    <div className="glass-card rounded-lg p-6" data-testid="predictions-panel">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-heading font-semibold">AI Predictions</h3>
        </div>
        <span className="text-xs text-zinc-400 font-mono">GNN Model</span>
      </div>

      <div className="space-y-3">
        {predictionInsights.map((prediction) => (
          <div
            key={prediction.id}
            className={`glass-card rounded-lg p-4 border ${
              getSeverityColor(prediction.severity)
            } hover-lift cursor-pointer`}
            data-testid={`prediction-${prediction.id}`}
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-zinc-800">
                {getSeverityIcon(prediction.severity)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm" data-testid={`prediction-title-${prediction.id}`}>
                    {prediction.title}
                  </h4>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-mono ${
                      prediction.severity === 'high'
                        ? 'bg-red-500/20 text-red-400'
                        : prediction.severity === 'medium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-cyan-500/20 text-cyan-400'
                    }`}
                    data-testid={`prediction-confidence-${prediction.id}`}
                  >
                    {prediction.confidence}%
                  </span>
                </div>

                <p className="text-xs text-zinc-400 mb-3" data-testid={`prediction-desc-${prediction.id}`}>
                  {prediction.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    Timeframe: <span className="text-cyan-400">{prediction.timeframe}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-zinc-500" />
                </div>

                {/* Recommendation */}
                <div className="mt-3 pt-3 border-t border-zinc-800">
                  <div className="flex items-start space-x-2">
                    <Lightbulb className="w-3 h-3 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-zinc-400 italic" data-testid={`prediction-rec-${prediction.id}`}>
                      {prediction.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Model Info */}
      <div className="mt-4 pt-4 border-t border-zinc-800">
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>Model: GCN-v2.3</span>
          <span className="flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-glow"></span>
            <span>Live</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default PredictionsPanel;