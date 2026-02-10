import React, { useRef, useEffect } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import * as THREE from 'three';
import { supplyChainNodes, supplyChainLinks } from '../data/mockData';

const NeuralMap = ({ onNodeClick }) => {
  const graphRef = useRef();

  useEffect(() => {
    if (graphRef.current) {
      // Auto-rotate the graph
      const fg = graphRef.current;
      let angle = 0;
      const rotateInterval = setInterval(() => {
        angle += 0.003;
        fg.cameraPosition({
          x: 300 * Math.sin(angle),
          z: 300 * Math.cos(angle),
          y: 100
        });
      }, 50);

      return () => clearInterval(rotateInterval);
    }
  }, []);

  const getNodeColor = (node) => {
    if (node.riskScore < 20) return '#10B981'; // Green - Low risk
    if (node.riskScore < 35) return '#22D3EE'; // Cyan - Medium risk
    return '#EF4444'; // Red - High risk
  };

  const getNodeSize = (node) => {
    if (node.type === 'port') return 8;
    if (node.type === 'warehouse') return 6;
    return 5; // supplier
  };

  const graphData = {
    nodes: supplyChainNodes.map(node => ({
      ...node,
      val: getNodeSize(node),
      color: getNodeColor(node),
    })),
    links: supplyChainLinks.map(link => ({
      ...link,
      color: link.strength > 80 ? '#22D3EE80' : '#52525B80',
    })),
  };

  return (
    <div className="graph-container h-[600px]" data-testid="neural-map-3d">
      <ForceGraph3D
        ref={graphRef}
        graphData={graphData}
        nodeLabel={(node) => `
          <div style="
            background: rgba(0, 0, 0, 0.9);
            border: 1px solid rgba(34, 211, 238, 0.3);
            padding: 8px 12px;
            border-radius: 6px;
            color: white;
            font-family: 'Plus Jakarta Sans', sans-serif;
          ">
            <div style="font-weight: 600; margin-bottom: 4px;">${node.name}</div>
            <div style="font-size: 12px; color: #A1A1AA;">Type: ${node.type}</div>
            <div style="font-size: 12px; color: #A1A1AA;">Risk Score: <span style="color: ${getNodeColor(node)}; font-weight: 700;">${node.riskScore}</span></div>
          </div>
        `}
        nodeThreeObject={(node) => {
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: new THREE.CanvasTexture((() => {
                const canvas = document.createElement('canvas');
                canvas.width = 64;
                canvas.height = 64;
                const ctx = canvas.getContext('2d');
                
                // Draw glow
                const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
                gradient.addColorStop(0, node.color);
                gradient.addColorStop(0.5, node.color + '80');
                gradient.addColorStop(1, node.color + '00');
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, 64, 64);
                
                // Draw core
                ctx.beginPath();
                ctx.arc(32, 32, 8, 0, 2 * Math.PI);
                ctx.fillStyle = node.color;
                ctx.fill();
                
                return canvas;
              })()),
              transparent: true,
            })
          );
          sprite.scale.set(12, 12, 1);
          return sprite;
        }}
        onNodeClick={(node) => onNodeClick(node)}
        linkWidth={(link) => link.strength / 50}
        linkOpacity={0.4}
        backgroundColor="#09090B"
        showNavInfo={false}
      />
    </div>
  );
};

export default NeuralMap;