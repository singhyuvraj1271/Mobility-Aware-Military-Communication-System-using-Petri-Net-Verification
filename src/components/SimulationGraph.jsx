import React, { useEffect, useRef } from 'react';
import CytoscapeComponent from 'react-cytoscapejs';
import cytoscape from 'cytoscape';

// Define cy stylesheet for military aesthetic
const cyStylesheet = [
  {
    selector: 'node',
    style: {
      'background-color': 'data(color)',
      'label': 'data(label)',
      'color': '#e0f0e0',
      'font-size': '10px',
      'font-family': 'Orbitron, monospace',
      'text-valign': 'bottom',
      'text-halign': 'center',
      'text-margin-y': '4px',
      'width': 18,
      'height': 18,
      'border-width': 2,
      'border-color': 'data(borderColor)',
      'transition-property': 'background-color, border-color, position',
      'transition-duration': '0.5s',
    }
  },
  {
    selector: 'edge',
    style: {
      'width': 1.5,
      'line-color': '#3b5a3b',
      'target-arrow-shape': 'none',
      'curve-style': 'straight',
      'opacity': 0.6,
      'transition-property': 'line-color, opacity',
      'transition-duration': '0.3s'
    }
  },
  {
    selector: 'edge.active',
    style: {
      'line-color': '#fcdc00', /* Yellow connection sending message */
      'opacity': 1,
      'width': 2.5,
      'line-style': 'dashed',
      'line-dash-pattern': [4, 4],
      'line-dash-offset': 24
    }
  }
];

const SimulationGraph = ({ nodes, edges }) => {
  const cyRef = useRef(null);

  // Combine elements
  const elements = [...nodes, ...edges];

  useEffect(() => {
    if (cyRef.current) {
      const cy = cyRef.current;
      cy.elements().remove();
      cy.add(elements);
      
      // We don't want cytoscape to run a layout constantly, 
      // we only render positions passed down directly.
    }
  }, [nodes, edges]);

  return (
    <div className="cy-container" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 10, display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#e0f0e0' }}><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--accent-red)', borderRadius: '50%' }}></span> Idle</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#e0f0e0' }}><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--accent-yellow)', borderRadius: '50%' }}></span> Active</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#e0f0e0' }}><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--accent-green)', borderRadius: '50%' }}></span> Received</div>
      </div>

      <CytoscapeComponent
        elements={elements}
        style={{ width: '100%', height: '100%' }}
        stylesheet={cyStylesheet}
        cy={(cy) => { cyRef.current = cy; }}
        layout={{ name: 'preset' }}
        panningEnabled={true}
        zoomingEnabled={true}
        boxSelectionEnabled={false}
        autoungrabify={false}
      />
    </div>
  );
};

export default SimulationGraph;
