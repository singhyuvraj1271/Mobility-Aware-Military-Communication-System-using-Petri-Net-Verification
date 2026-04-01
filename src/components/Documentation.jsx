import React from 'react';
import { Book, Play, Settings, Activity, ShieldCheck, Zap, Server } from 'lucide-react';

const Documentation = () => {
  return (
    <div style={{ color: 'var(--text-primary)', maxWidth: '900px', paddingBottom: '40px', overflowY: 'auto', height: '100%', padding: '24px' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Book size={24} /> System Documentation
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
        Complete user guide for the Mobility-Aware Military Communication System.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* A. Overview */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-yellow)', marginBottom: '12px' }}>
            <Server size={18} /> A. Overview
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            A mobility-aware military communication system where soldiers act as nodes and communicate via broadcast in a dynamic network.
          </p>
        </div>

        {/* B. How to Run the Simulation */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)', marginBottom: '12px' }}>
            <Play size={18} /> B. How to Run the Simulation
          </h3>
          <ol style={{ marginLeft: '24px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            <li>Enter number of soldiers</li>
            <li>Select message type</li>
            <li>Set communication distance</li>
            <li>Choose simulation time steps</li>
            <li>Click "START"</li>
            <li>Observe node movement and message propagation</li>
          </ol>
        </div>

        {/* C. Input Format Explanation */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-green)', marginBottom: '12px' }}>
            <Settings size={18} /> C. Input Format Explanation
          </h3>
          <ul style={{ marginLeft: '24px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            <li style={{ marginBottom: '8px' }}><strong>Number of Soldiers:</strong> Total nodes in the system</li>
            <li style={{ marginBottom: '8px' }}><strong>Communication Distance Threshold:</strong> Maximum distance for communication between nodes</li>
            <li style={{ marginBottom: '8px' }}><strong>Initial States:</strong> Idle, Active, Received</li>
            <li style={{ marginBottom: '8px' }}><strong>Message Type:</strong> Attack, Move, Alert</li>
            <li style={{ marginBottom: '8px' }}><strong>Source Node:</strong> Node that initiates communication</li>
            <li style={{ marginBottom: '8px' }}><strong>Mobility Type:</strong> Random or predefined movement</li>
            <li style={{ marginBottom: '8px' }}><strong>Time Steps:</strong> Duration of simulation</li>
            <li style={{ marginBottom: '8px' }}><strong>Failed Nodes:</strong> Nodes that cannot receive messages</li>
          </ul>
        </div>

        {/* D. Output Format Explanation */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-yellow)', marginBottom: '12px' }}>
            <Activity size={18} /> D. Output Format Explanation
          </h3>
          <ul style={{ marginLeft: '24px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            <li style={{ marginBottom: '8px' }}><strong>Nodes Reached:</strong> Number of nodes that received the message</li>
            <li style={{ marginBottom: '8px' }}><strong>Communication Success (%):</strong> (Nodes Reached / Total Nodes) × 100</li>
            <li style={{ marginBottom: '8px' }}>
              <strong>Visualization:</strong>
              <ul style={{ marginLeft: '20px', marginTop: '4px' }}>
                <li><span style={{ color: 'var(--accent-red)' }}>Red</span> → Idle</li>
                <li><span style={{ color: 'var(--accent-yellow)' }}>Yellow</span> → Active</li>
                <li><span style={{ color: 'var(--accent-green)' }}>Green</span> → Received</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* E. Verification Concepts */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)', marginBottom: '12px' }}>
            <ShieldCheck size={18} /> E. Verification Concepts
          </h3>
          <ul style={{ marginLeft: '24px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            <li style={{ marginBottom: '8px' }}><strong>Coverability:</strong> At least one node receives the message</li>
            <li style={{ marginBottom: '8px' }}><strong>Reachability:</strong> All nodes receive the message</li>
          </ul>
        </div>

        {/* F. Advanced Features */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-green)', marginBottom: '12px' }}>
            <Zap size={18} /> F. Advanced Features
          </h3>
          <ul style={{ marginLeft: '24px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            <li>Distance-based communication</li>
            <li>Dynamic topology (mobility)</li>
            <li>Custom adjacency matrix</li>
            <li>Failure simulation</li>
            <li>Target-based verification</li>
          </ul>
        </div>

        {/* G. How the System Works (Internally) */}
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', marginBottom: '12px' }}>
            <Server size={18} /> G. How the System Works (Internally)
          </h3>
          <ul style={{ marginLeft: '24px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            <li>Nodes move over time</li>
            <li>Distance between nodes determines communication</li>
            <li>Messages propagate via broadcast</li>
            <li>System checks verification properties</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Documentation;
