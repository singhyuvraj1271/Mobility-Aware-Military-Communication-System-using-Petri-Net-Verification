import React from 'react';
import CytoscapeComponent from 'react-cytoscapejs';

const cyStylesheet = [
  {
    selector: 'node[type="place"]',
    style: {
      'shape': 'ellipse',
      'background-color': 'data(color)',
      'label': 'data(label)',
      'color': '#ffffff',
      'font-family': 'Inter, sans-serif',
      'font-size': '14px',
      'text-valign': 'top',
      'text-halign': 'center',
      'text-margin-y': '-10px',
      'width': 60,
      'height': 60,
      'border-width': 2,
      'border-color': 'data(borderColor)',
      'content': 'data(tokenCount)',
      'text-background-color': '#000',
      'text-background-opacity': 0.5,
      'text-background-padding': '4px',
      'text-background-shape': 'roundrectangle'
    }
  },
  {
    selector: 'node[type="transition"]',
    style: {
      'shape': 'rectangle',
      'background-color': '#1f2937',
      'label': 'data(label)',
      'color': '#8a9f8a',
      'font-family': 'Inter, sans-serif',
      'font-size': '12px',
      'text-valign': 'bottom',
      'text-halign': 'center',
      'text-margin-y': '6px',
      'width': 20,
      'height': 80,
      'border-width': 1,
      'border-color': '#3b5a3b',
    }
  },
  {
    selector: 'edge',
    style: {
      'width': 2,
      'line-color': '#566c56',
      'target-arrow-shape': 'triangle',
      'target-arrow-color': '#566c56',
      'curve-style': 'bezier'
    }
  }
];

const PetriNetGraph = ({ tokens }) => {
  const elements = [
    // Places
    { data: { id: 'idle', type: 'place', label: 'Idle', color: 'rgba(255,51,51,0.2)', borderColor: '#ff3333', tokenCount: tokens.idle }, position: { x: 100, y: 200 } },
    { data: { id: 'active', type: 'place', label: 'Active', color: 'rgba(252,220,0,0.2)', borderColor: '#fcdc00', tokenCount: tokens.active }, position: { x: 350, y: 200 } },
    { data: { id: 'received', type: 'place', label: 'Received', color: 'rgba(57,255,20,0.2)', borderColor: '#39ff14', tokenCount: tokens.received }, position: { x: 600, y: 200 } },
    
    // Transitions
    { data: { id: 't1', type: 'transition', label: 'Receive Message' }, position: { x: 225, y: 200 } },
    { data: { id: 't2', type: 'transition', label: 'Broadcast' }, position: { x: 475, y: 200 } },

    // Edges
    { data: { source: 'idle', target: 't1' } },
    { data: { source: 't1', target: 'active' } },
    { data: { source: 'active', target: 't2' } },
    { data: { source: 't2', target: 'received' } },
  ];

  return (
    <div className="cy-container" style={{ background: 'var(--bg-secondary)' }}>
      <CytoscapeComponent
        elements={elements}
        style={{ width: '100%', height: '100%' }}
        stylesheet={cyStylesheet}
        layout={{ name: 'preset' }}
        panningEnabled={true}
        zoomingEnabled={true}
        userZoomingEnabled={false}
        userPanningEnabled={false}
        boxSelectionEnabled={false}
      />
    </div>
  );
};

export default PetriNetGraph;
