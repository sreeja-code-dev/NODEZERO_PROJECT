import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Shield, TrendingUp, Network, ArrowRight, Zap, Globe, BarChart3 } from 'lucide-react';
import { Button } from '../components/ui/button';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative neural-grid-bg">
        {/* Navbar */}
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
              <Network className="w-6 h-6 text-black" />
            </div>
            <span className="text-2xl font-heading font-bold">AlphaPath</span>
          </div>
          <Button
            data-testid="nav-dashboard-btn"
            onClick={() => navigate('/dashboard')}
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold shadow-[0_0_15px_rgba(34,211,238,0.4)] rounded-md px-6"
          >
            Launch Dashboard
          </Button>
        </nav>

        {/* Hero Content */}
        <div className="container mx-auto px-6 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <div className="glass-card px-4 py-2 rounded-full text-sm text-cyan-400 border border-cyan-400/30">
                  <Zap className="inline w-4 h-4 mr-2" />
                  Powered by Graph Neural Networks
                </div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-heading font-bold leading-tight">
                Global Supply Chain
                <span className="block text-gradient-cyan">Neural Map</span>
              </h1>
              <p className="text-xl text-zinc-400 leading-relaxed">
                Predict and mitigate supply chain disruptions before they happen. Powered by advanced AI, AlphaPath analyzes your entire logistics network in real-time.
              </p>
              <div className="flex gap-4">
                <Button
                  data-testid="hero-get-started-btn"
                  onClick={() => navigate('/dashboard')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold text-lg px-8 py-6 shadow-[0_0_20px_rgba(34,211,238,0.4)] rounded-md group"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  data-testid="hero-learn-more-btn"
                  variant="outline"
                  className="bg-transparent border-zinc-700 text-white hover:bg-zinc-900 text-lg px-8 py-6 rounded-md"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="glass-card rounded-2xl p-2 neon-border-cyan">
                <img
                  src="https://images.unsplash.com/photo-1661756977826-c66970f2a2cb?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Supply Chain Network"
                  className="rounded-xl w-full h-auto"
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 neon-border-cyan">
                <div className="text-sm text-zinc-400">Network Health</div>
                <div className="text-3xl font-mono font-bold text-cyan-400">98.5%</div>
              </div>
              <div className="absolute -top-6 -right-6 glass-card rounded-xl p-4 border border-purple-500/30">
                <div className="text-sm text-zinc-400">Active Routes</div>
                <div className="text-3xl font-mono font-bold text-purple-400">247</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
            Resilience Through Intelligence
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Advanced Graph Neural Networks analyze every node and connection in your supply chain
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card rounded-xl p-6 hover-lift group" data-testid="feature-card-predictive">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-xl font-heading font-semibold mb-2">Predictive Analytics</h3>
            <p className="text-zinc-400">
              AI-powered predictions identify risks 7-14 days before they materialize
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 hover-lift group" data-testid="feature-card-realtime">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-heading font-semibold mb-2">Real-Time Monitoring</h3>
            <p className="text-zinc-400">
              Live telemetry from IoT trackers across your entire logistics network
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 hover-lift group" data-testid="feature-card-risk">
            <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-heading font-semibold mb-2">Risk Scoring</h3>
            <p className="text-zinc-400">
              Dynamic risk scores for every supplier, port, route, and warehouse
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 hover-lift group" data-testid="feature-card-optimization">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-xl font-heading font-semibold mb-2">Route Optimization</h3>
            <p className="text-zinc-400">
              Automatically suggests alternative routes to minimize disruptions
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-6 py-24">
        <div className="glass-card rounded-2xl p-12">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center" data-testid="stat-accuracy">
              <div className="text-5xl font-mono font-bold text-cyan-400 mb-2">94.3%</div>
              <div className="text-zinc-400">Prediction Accuracy</div>
            </div>
            <div className="text-center" data-testid="stat-reduction">
              <div className="text-5xl font-mono font-bold text-green-400 mb-2">-67%</div>
              <div className="text-zinc-400">Disruption Impact Reduction</div>
            </div>
            <div className="text-center" data-testid="stat-monitoring">
              <div className="text-5xl font-mono font-bold text-purple-400 mb-2">24/7</div>
              <div className="text-zinc-400">Network Monitoring</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-6 py-24">
        <div className="glass-card rounded-2xl p-12 lg:p-16 text-center neon-border-cyan">
          <BarChart3 className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
            Ready to Transform Your Supply Chain?
          </h2>
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
            Join leading enterprises using AlphaPath to build resilient, predictive supply chains
          </p>
          <Button
            data-testid="cta-dashboard-btn"
            onClick={() => navigate('/dashboard')}
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold text-lg px-10 py-6 shadow-[0_0_25px_rgba(34,211,238,0.5)] rounded-md"
          >
            View Live Dashboard
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-zinc-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
              <Network className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-heading font-bold">AlphaPath</span>
          </div>
          <div className="text-zinc-500 text-sm">
            © 2024 AlphaPath. Powered by Graph Neural Networks.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;