import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Network, Activity, AlertTriangle, BarChart3, Settings, Home, Menu, X, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import NeuralMap from '../components/NeuralMap';
import DisruptionFeed from '../components/DisruptionFeed';
import AnalyticsPanel from '../components/AnalyticsPanel';
import NodeDetailsPanel from '../components/NodeDetailsPanel';
import PredictionsPanel from '../components/PredictionsPanel';
import { supplyChainNodes, disruptions, analyticsData } from '../data/mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeView, setActiveView] = useState('map');

  const highRiskNodes = useMemo(() => {
    return supplyChainNodes.filter(node => node.riskScore > 30).length;
  }, []);

  const activeDisruptions = useMemo(() => {
    return disruptions.filter(d => d.status === 'active').length;
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex" data-testid="dashboard-container">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } glass-card border-r border-zinc-800 transition-all duration-300 flex flex-col`}
        data-testid="sidebar"
      >
        {/* Logo */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
                <Network className="w-5 h-5 text-black" />
              </div>
              <span className="text-lg font-heading font-bold">AlphaPath</span>
            </div>
          )}
          <Button
            data-testid="sidebar-toggle-btn"
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-zinc-800"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <button
            data-testid="nav-home-btn"
            onClick={() => navigate('/')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors ${
              !sidebarOpen && 'justify-center'
            }`}
          >
            <Home className="w-5 h-5" />
            {sidebarOpen && <span>Home</span>}
          </button>
          <button
            data-testid="nav-map-btn"
            onClick={() => setActiveView('map')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'map' ? 'bg-cyan-500/10 text-cyan-400' : 'hover:bg-zinc-800'
            } ${!sidebarOpen && 'justify-center'}`}
          >
            <Network className="w-5 h-5" />
            {sidebarOpen && <span>Neural Map</span>}
          </button>
          <button
            data-testid="nav-analytics-btn"
            onClick={() => setActiveView('analytics')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'analytics' ? 'bg-cyan-500/10 text-cyan-400' : 'hover:bg-zinc-800'
            } ${!sidebarOpen && 'justify-center'}`}
          >
            <BarChart3 className="w-5 h-5" />
            {sidebarOpen && <span>Analytics</span>}
          </button>
          <button
            data-testid="nav-disruptions-btn"
            onClick={() => setActiveView('disruptions')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'disruptions' ? 'bg-cyan-500/10 text-cyan-400' : 'hover:bg-zinc-800'
            } ${!sidebarOpen && 'justify-center'}`}
          >
            <AlertTriangle className="w-5 h-5" />
            {sidebarOpen && <span>Disruptions</span>}
            {sidebarOpen && activeDisruptions > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full font-mono">
                {activeDisruptions}
              </span>
            )}
          </button>
        </nav>

        {/* Settings */}
        <div className="p-4 border-t border-zinc-800">
          <button
            data-testid="settings-btn"
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors ${
              !sidebarOpen && 'justify-center'
            }`}
          >
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span>Settings</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="glass-card border-b border-zinc-800 p-6" data-testid="dashboard-header">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-heading font-bold">Supply Chain Command Center</h1>
              <p className="text-sm text-zinc-400 mt-1">Real-time network monitoring and predictive analytics</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="glass-card px-4 py-2 rounded-lg" data-testid="network-health">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-zinc-400">Network Health</span>
                  <span className="font-mono font-bold text-green-400">{analyticsData.networkHealth.overall}%</span>
                </div>
              </div>
              <div className="glass-card px-4 py-2 rounded-lg" data-testid="high-risk-nodes">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span className="text-sm text-zinc-400">High Risk</span>
                  <span className="font-mono font-bold text-red-400">{highRiskNodes}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-6">
          {activeView === 'map' && (
            <div className="grid grid-cols-12 gap-4 h-full" data-testid="map-view">
              {/* Neural Map - Main */}
              <div className="col-span-8 glass-card rounded-lg p-4" data-testid="neural-map-container">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-heading font-semibold">Global Network Visualization</h2>
                  <div className="flex items-center space-x-2 text-xs text-zinc-400">
                    <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-green-400 mr-1"></span> Low Risk</span>
                    <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-cyan-400 mr-1"></span> Medium</span>
                    <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-red-400 mr-1"></span> High Risk</span>
                  </div>
                </div>
                <NeuralMap onNodeClick={setSelectedNode} />
              </div>

              {/* Right Panel */}
              <div className="col-span-4 space-y-4 overflow-auto scrollbar-hide">
                <PredictionsPanel />
                <DisruptionFeed disruptions={disruptions.slice(0, 3)} />
              </div>
            </div>
          )}

          {activeView === 'analytics' && (
            <div data-testid="analytics-view">
              <AnalyticsPanel />
            </div>
          )}

          {activeView === 'disruptions' && (
            <div className="grid grid-cols-12 gap-4" data-testid="disruptions-view">
              <div className="col-span-8">
                <DisruptionFeed disruptions={disruptions} fullView />
              </div>
              <div className="col-span-4">
                <div className="glass-card rounded-lg p-6">
                  <h3 className="text-lg font-heading font-semibold mb-4">Disruption Statistics</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-zinc-400">Active</span>
                        <span className="font-mono text-red-400">{disruptions.filter(d => d.status === 'active').length}</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-red-500 h-full" style={{ width: `${(disruptions.filter(d => d.status === 'active').length / disruptions.length) * 100}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-zinc-400">Resolving</span>
                        <span className="font-mono text-yellow-400">{disruptions.filter(d => d.status === 'resolving').length}</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-yellow-500 h-full" style={{ width: `${(disruptions.filter(d => d.status === 'resolving').length / disruptions.length) * 100}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-zinc-400">Monitoring</span>
                        <span className="font-mono text-cyan-400">{disruptions.filter(d => d.status === 'monitoring').length}</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full" style={{ width: `${(disruptions.filter(d => d.status === 'monitoring').length / disruptions.length) * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Node Details Side Panel */}
      {selectedNode && (
        <NodeDetailsPanel
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;