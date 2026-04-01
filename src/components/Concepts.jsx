import React from 'react';
import { BookOpen, Network, CheckCircle } from 'lucide-react';

const Concepts = () => {
  return (
    <div style={{ color: 'var(--text-primary)', maxWidth: '800px', paddingBottom: '40px', overflowY: 'auto', height: '100%' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <BookOpen size={24} /> Mobility-Aware Military Communication System
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
        This system simulates the propagation of military directives across a dynamic mobile ad-hoc network (MANET) of soldiers. 
        It uses formal verification concepts derived from Petri Nets to mathematically or empirically guarantee the properties of the communication network.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-yellow)', marginBottom: '12px' }}>
            <Network size={18} /> What are Petri Nets?
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
            A Petri Net is a mathematical modeling language for the description of distributed systems.
            It is defined by:
            <ul style={{ marginLeft: '24px', marginTop: '8px', marginBottom: '8px' }}>
              <li><strong>Places:</strong> Circles representing states (e.g., Idle, Active, Received).</li>
              <li><strong>Transitions:</strong> Rectangles representing events (e.g., Receive Message, Broadcast Message).</li>
              <li><strong>Tokens:</strong> Dots within places representing entities (e.g., Soldiers) in that state.</li>
            </ul>
            In our model, a soldier transitions from 'Idle' to 'Active' upon receiving a message, and from 'Active' to 'Received' after broadcasting it to nearby peers.
          </p>
        </div>

        <div style={{ background: 'var(--bg-panel)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)', marginBottom: '12px' }}>
            <CheckCircle size={18} /> Formal Verification Concepts
          </h3>
          
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Coverage / Coverability</h4>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
              <strong>Coverability</strong> checks if it's possible starting from an initial state to reach a state that 
              "covers" (is greater than or equal to) a target marking. In our context, Coverability asks: 
              <em>"Will every soldier eventually receive the message?"</em>
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Reachability</h4>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
              <strong>Reachability</strong> is stricter than coverability. It asks if a specific target state can be reached 
              *exactly* from the initial state by firing a sequence of transitions. In our context, Reachability asks: 
              <em>"Is there a path through the dynamic network graph where a specific tactical formation state is perfectly achieved?"</em>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Concepts;
