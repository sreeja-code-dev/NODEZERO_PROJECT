// Mock data for AlphaPath Supply Chain Network

export const supplyChainNodes = [
  // Suppliers
  { id: 'SUP-001', name: 'Shanghai Electronics', type: 'supplier', country: 'China', riskScore: 23, lat: 31.2304, lon: 121.4737 },
  { id: 'SUP-002', name: 'Taiwan Semiconductors', type: 'supplier', country: 'Taiwan', riskScore: 18, lat: 25.0330, lon: 121.5654 },
  { id: 'SUP-003', name: 'Vietnam Textiles', type: 'supplier', country: 'Vietnam', riskScore: 45, lat: 21.0285, lon: 105.8542 },
  { id: 'SUP-004', name: 'India Manufacturing', type: 'supplier', country: 'India', riskScore: 35, lat: 19.0760, lon: 72.8777 },
  { id: 'SUP-005', name: 'Germany Automotive', type: 'supplier', country: 'Germany', riskScore: 12, lat: 48.1351, lon: 11.5820 },
  
  // Ports
  { id: 'PORT-001', name: 'Port of Shanghai', type: 'port', country: 'China', riskScore: 28, lat: 31.3547, lon: 121.6434 },
  { id: 'PORT-002', name: 'Port of Los Angeles', type: 'port', country: 'USA', riskScore: 42, lat: 33.7405, lon: -118.2718 },
  { id: 'PORT-003', name: 'Port of Rotterdam', type: 'port', country: 'Netherlands', riskScore: 15, lat: 51.9244, lon: 4.4777 },
  { id: 'PORT-004', name: 'Port of Singapore', type: 'port', country: 'Singapore', riskScore: 8, lat: 1.2644, lon: 103.8220 },
  { id: 'PORT-005', name: 'Port of Hamburg', type: 'port', country: 'Germany', riskScore: 19, lat: 53.5511, lon: 9.9937 },
  { id: 'PORT-006', name: 'Port of Dubai', type: 'port', country: 'UAE', riskScore: 31, lat: 25.2048, lon: 55.2708 },
  
  // Warehouses
  { id: 'WH-001', name: 'California Distribution', type: 'warehouse', country: 'USA', riskScore: 22, lat: 34.0522, lon: -118.2437 },
  { id: 'WH-002', name: 'London Hub', type: 'warehouse', country: 'UK', riskScore: 16, lat: 51.5074, lon: -0.1278 },
  { id: 'WH-003', name: 'Tokyo Center', type: 'warehouse', country: 'Japan', riskScore: 14, lat: 35.6762, lon: 139.6503 },
  { id: 'WH-004', name: 'Sydney Warehouse', type: 'warehouse', country: 'Australia', riskScore: 11, lat: -33.8688, lon: 151.2093 },
  { id: 'WH-005', name: 'São Paulo Hub', type: 'warehouse', country: 'Brazil', riskScore: 38, lat: -23.5505, lon: -46.6333 },
];

export const supplyChainLinks = [
  // Supplier to Port connections
  { source: 'SUP-001', target: 'PORT-001', strength: 85, type: 'supply' },
  { source: 'SUP-002', target: 'PORT-001', strength: 72, type: 'supply' },
  { source: 'SUP-003', target: 'PORT-004', strength: 68, type: 'supply' },
  { source: 'SUP-004', target: 'PORT-006', strength: 55, type: 'supply' },
  { source: 'SUP-005', target: 'PORT-005', strength: 90, type: 'supply' },
  
  // Port to Port routes
  { source: 'PORT-001', target: 'PORT-002', strength: 95, type: 'route' },
  { source: 'PORT-001', target: 'PORT-004', strength: 88, type: 'route' },
  { source: 'PORT-003', target: 'PORT-002', strength: 82, type: 'route' },
  { source: 'PORT-004', target: 'PORT-002', strength: 78, type: 'route' },
  { source: 'PORT-005', target: 'PORT-003', strength: 91, type: 'route' },
  { source: 'PORT-006', target: 'PORT-003', strength: 73, type: 'route' },
  
  // Port to Warehouse connections
  { source: 'PORT-002', target: 'WH-001', strength: 93, type: 'distribution' },
  { source: 'PORT-003', target: 'WH-002', strength: 87, type: 'distribution' },
  { source: 'PORT-001', target: 'WH-003', strength: 79, type: 'distribution' },
  { source: 'PORT-004', target: 'WH-004', strength: 84, type: 'distribution' },
  { source: 'PORT-002', target: 'WH-005', strength: 71, type: 'distribution' },
];

export const disruptions = [
  {
    id: 'DIS-001',
    type: 'weather',
    severity: 'high',
    title: 'Typhoon Alert - Port of Shanghai',
    location: 'Port of Shanghai',
    nodeId: 'PORT-001',
    description: 'Category 3 typhoon approaching. Expected delays of 48-72 hours.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    impact: 'High',
    status: 'active',
  },
  {
    id: 'DIS-002',
    type: 'labor',
    severity: 'medium',
    title: 'Port Strike - Los Angeles',
    location: 'Port of Los Angeles',
    nodeId: 'PORT-002',
    description: 'Dockworkers union has called for a 48-hour strike starting tomorrow.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    impact: 'Medium',
    status: 'active',
  },
  {
    id: 'DIS-003',
    type: 'geopolitical',
    severity: 'low',
    title: 'Trade Policy Update - Vietnam',
    location: 'Vietnam Textiles',
    nodeId: 'SUP-003',
    description: 'New export regulations may cause minor processing delays.',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    impact: 'Low',
    status: 'monitoring',
  },
  {
    id: 'DIS-004',
    type: 'equipment',
    severity: 'medium',
    title: 'Crane Malfunction - Hamburg',
    location: 'Port of Hamburg',
    nodeId: 'PORT-005',
    description: 'Main container crane under repair. Reduced capacity by 30%.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    impact: 'Medium',
    status: 'resolving',
  },
  {
    id: 'DIS-005',
    type: 'capacity',
    severity: 'high',
    title: 'Warehouse Capacity Critical',
    location: 'São Paulo Hub',
    nodeId: 'WH-005',
    description: 'Storage at 95% capacity. New shipments may face delays.',
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    impact: 'High',
    status: 'active',
  },
];

export const analyticsData = {
  networkHealth: {
    overall: 78,
    trend: 'stable',
    lastUpdated: new Date().toISOString(),
  },
  riskDistribution: [
    { name: 'Low Risk', value: 6, color: '#10B981' },
    { name: 'Medium Risk', value: 5, color: '#22D3EE' },
    { name: 'High Risk', value: 4, color: '#EF4444' },
  ],
  capacityUtilization: [
    { month: 'Jan', utilization: 72 },
    { month: 'Feb', utilization: 68 },
    { month: 'Mar', utilization: 75 },
    { month: 'Apr', utilization: 82 },
    { month: 'May', utilization: 79 },
    { month: 'Jun', utilization: 85 },
  ],
  disruptionTrends: [
    { month: 'Jan', weather: 3, labor: 1, equipment: 2, geopolitical: 1 },
    { month: 'Feb', weather: 2, labor: 2, equipment: 1, geopolitical: 2 },
    { month: 'Mar', weather: 4, labor: 1, equipment: 3, geopolitical: 1 },
    { month: 'Apr', weather: 5, labor: 3, equipment: 2, geopolitical: 2 },
    { month: 'May', weather: 3, labor: 2, equipment: 1, geopolitical: 1 },
    { month: 'Jun', weather: 6, labor: 4, equipment: 2, geopolitical: 3 },
  ],
  performanceMetrics: {
    avgDeliveryTime: 14.2,
    onTimeDelivery: 87.5,
    totalShipments: 1243,
    activeRoutes: 47,
  },
};

export const nodeDetails = {
  'PORT-001': {
    name: 'Port of Shanghai',
    image: 'https://images.unsplash.com/photo-1758745791998-11ea5eb5df40?crop=entropy&cs=srgb&fm=jpg&q=85',
    capacity: '43.3M TEU/year',
    currentLoad: '89%',
    avgProcessingTime: '2.3 days',
    connectedNodes: 8,
    recentIncidents: 3,
    coordinates: '31.3547°N, 121.6434°E',
  },
  'PORT-002': {
    name: 'Port of Los Angeles',
    image: 'https://images.unsplash.com/photo-1621697944804-d0a393f7e01a?crop=entropy&cs=srgb&fm=jpg&q=85',
    capacity: '9.2M TEU/year',
    currentLoad: '76%',
    avgProcessingTime: '3.1 days',
    connectedNodes: 12,
    recentIncidents: 5,
    coordinates: '33.7405°N, 118.2718°W',
  },
  'WH-001': {
    name: 'California Distribution',
    image: 'https://images.unsplash.com/photo-1739204618173-3e89def7140f?crop=entropy&cs=srgb&fm=jpg&q=85',
    capacity: '2.5M sq ft',
    currentLoad: '82%',
    avgProcessingTime: '1.2 days',
    connectedNodes: 6,
    recentIncidents: 1,
    coordinates: '34.0522°N, 118.2437°W',
  },
};

export const predictionInsights = [
  {
    id: 'PRED-001',
    type: 'risk',
    severity: 'high',
    title: 'Weather Risk Forecast',
    description: 'GNN model predicts 75% probability of severe weather disruption in Asia-Pacific routes within 7 days.',
    confidence: 75,
    timeframe: '7 days',
    recommendation: 'Consider rerouting shipments through Port of Singapore',
  },
  {
    id: 'PRED-002',
    type: 'capacity',
    severity: 'medium',
    title: 'Warehouse Capacity Alert',
    description: 'California Distribution expected to reach 95% capacity by end of month.',
    confidence: 82,
    timeframe: '14 days',
    recommendation: 'Accelerate outbound shipments or activate overflow facility',
  },
  {
    id: 'PRED-003',
    type: 'optimization',
    severity: 'low',
    title: 'Route Optimization Opportunity',
    description: 'Alternative route through Rotterdam could reduce transit time by 2 days.',
    confidence: 68,
    timeframe: 'Current',
    recommendation: 'Evaluate cost-benefit of route change for priority shipments',
  },
];