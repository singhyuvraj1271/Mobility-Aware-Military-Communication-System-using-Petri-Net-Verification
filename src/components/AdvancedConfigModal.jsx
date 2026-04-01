import React, { useState, useEffect } from 'react';
import { X, Settings, Shuffle, Play } from 'lucide-react';
import './modal.css';

const AdvancedConfigModal = ({ isOpen, onClose, onSubmit, initialConfig }) => {
  const [numNodes, setNumNodes] = useState(10);
  const [nodeMatrix, setNodeMatrix] = useState([]);
  const [adjMatrix, setAdjMatrix] = useState([]);
  const [useCustomGraph, setUseCustomGraph] = useState(false);
  const [mobilityType, setMobilityType] = useState('Random Movement');
  const [predefinedPaths, setPredefinedPaths] = useState('');
  const [failedNodes, setFailedNodes] = useState('');
  const [dropProb, setDropProb] = useState(0);
  const [verificationTarget, setVerificationTarget] = useState(5);

  // Initialize and resize matrices when numNodes changes
  useEffect(() => {
    // Enforce max size to prevent rendering lag on massive matrix grids
    let count = Math.min(parseInt(numNodes, 10) || 5, 30);
    
    setNodeMatrix(prev => {
      const newM = [...prev];
      if (newM.length < count) {
        for (let i = newM.length; i < count; i++) {
          newM.push({ id: `S${i}`, state: i === 0 ? 'Active' : 'Idle', x: i * 20 + 50, y: i * 20 + 50 });
        }
      }
      return newM.slice(0, count);
    });

    setAdjMatrix(prev => {
      let newM = Array(count).fill(0).map(() => Array(count).fill(0));
      for (let r = 0; r < Math.min(prev.length, count); r++) {
        for (let c = 0; c < Math.min(prev[r].length, count); c++) {
          newM[r][c] = prev[r][c];
        }
      }
      return newM;
    });

  }, [numNodes]);

  const autoFillRandom = () => {
    setNodeMatrix(prev => prev.map(n => ({
      ...n,
      state: n.id === 'S0' ? 'Active' : 'Idle',
      x: Math.floor(Math.random() * 700) + 50,
      y: Math.floor(Math.random() * 500) + 50
    })));
  };

  const handleNodeChange = (idx, field, value) => {
    setNodeMatrix(prev => {
      const newM = [...prev];
      newM[idx] = { ...newM[idx], [field]: value };
      return newM;
    });
  };

  const toggleAdjEdge = (r, c) => {
    if (r === c) return; // No self loops
    setAdjMatrix(prev => {
      const newM = prev.map(row => [...row]);
      newM[r][c] = newM[r][c] === 1 ? 0 : 1;
      newM[c][r] = newM[r][c]; // Undirected graph
      return newM;
    });
  };

  const handleSubmit = () => {
    // Process advanced config
    const failedArray = failedNodes.split(',').map(s=>parseInt(s.replace(/\D/g,''))).filter(n=>!isNaN(n));
    
    const payload = {
      advancedMode: true,
      numNodes: Math.min(numNodes, 30),
      nodeMatrix,
      adjMatrix,
      useCustomGraph,
      mobilityType,
      predefinedPaths,
      failedNodes: failedArray,
      dropProb: parseFloat(dropProb),
      verificationTarget: parseInt(verificationTarget, 10) || 1
    };

    onSubmit(payload);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title"><Settings size={22} /> Advanced Simulation Matrix</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>
        
        <div className="modal-body">
          <div className="form-grid">
            
            {/* A. Configuration Matrix */}
            <div className="form-section" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
              <div className="form-section-title">
                A. Initial Configuration Matrix
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="number" value={numNodes} onChange={e => setNumNodes(e.target.value)} style={{ width: '60px', padding: '2px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid #333' }} min="2" max="30" title="Nodes (Max 30)" />
                  <button onClick={autoFillRandom} className="toggle-btn" style={{ padding: '2px 8px' }}><Shuffle size={12}/> Auto</button>
                </div>
              </div>
              
              <div style={{ flex: 1, overflowY: 'auto' }}>
                <table className="matrix-table">
                  <thead>
                    <tr><th>ID</th><th>State</th><th>X</th><th>Y</th></tr>
                  </thead>
                  <tbody>
                    {nodeMatrix.map((n, i) => (
                      <tr key={n.id}>
                        <td>{n.id}</td>
                        <td>
                          <select value={n.state} onChange={e => handleNodeChange(i, 'state', e.target.value)}>
                            <option value="Idle">Idle</option>
                            <option value="Active">Active</option>
                            <option value="Received">Received</option>
                          </select>
                        </td>
                        <td><input type="number" value={n.x} onChange={e => handleNodeChange(i, 'x', parseInt(e.target.value)||0)} /></td>
                        <td><input type="number" value={n.y} onChange={e => handleNodeChange(i, 'y', parseInt(e.target.value)||0)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* B. Adjacency Matrix */}
            <div className="form-section" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
              <div className="form-section-title">
                B. Adjacency Matrix (Comms Graph)
                <label style={{ fontSize: '0.75rem', textTransform: 'none', color: '#fff', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <input type="checkbox" checked={useCustomGraph} onChange={e=>setUseCustomGraph(e.target.checked)} />
                  Use Custom Graph Instead of Range
                </label>
              </div>

              <div style={{ flex: 1, overflow: 'auto', position: 'relative' }}>
                <div className="matrix-grid" style={{ gridTemplateColumns: `30px repeat(${nodeMatrix.length}, 24px)` }}>
                  {/* Top Header */}
                  <div className="matrix-cell header" style={{ border: 'none', background: 'transparent' }}></div>
                  {nodeMatrix.map(n => <div key={`th-${n.id}`} className="matrix-cell header" style={{fontSize: '10px'}}>{n.id.replace('S','')}</div>)}

                  {/* Rows */}
                  {adjMatrix.map((row, r) => (
                    <React.Fragment key={`r-${r}`}>
                      <div className="matrix-cell header" style={{fontSize: '10px'}}>{nodeMatrix[r].id}</div>
                      {row.map((val, c) => {
                        const isSelf = r === c;
                        return (
                          <div 
                            key={`c-${r}-${c}`} 
                            className={`matrix-cell ${isSelf ? 'disabled' : ''} ${val ? 'active-link' : ''}`}
                            onClick={() => !isSelf && toggleAdjEdge(r, c)}
                            style={{ opacity: useCustomGraph ? 1 : 0.3 }}
                          >
                            {isSelf ? '-' : val}
                          </div>
                        )
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

          </div>

          <div className="form-grid" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* C. Mobility Control */}
              <div className="form-section">
                <div className="form-section-title">C. Mobility Control</div>
                <select value={mobilityType} onChange={e=>setMobilityType(e.target.value)} style={{ width: '100%', marginBottom: '12px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--border-color)', color: '#fff', padding: '6px' }}>
                  <option value="Random Movement">Random Movement</option>
                  <option value="Predefined Path">Predefined Path</option>
                </select>
                
                {mobilityType === 'Predefined Path' && (
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Path Editor (e.g. S1: [(0,0),(200,200)])</label>
                    <textarea 
                      value={predefinedPaths} 
                      onChange={e=>setPredefinedPaths(e.target.value)}
                      style={{ width: '100%', height: '80px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid var(--border-color)', resize: 'vertical', fontFamily: 'monospace', fontSize: '0.75rem', padding: '6px' }}
                      placeholder="S0: [(50,50),(100,100)]&#10;S1: [(400,200)]"
                    />
                  </div>
                )}
              </div>
              
              {/* E. Target Verification */}
               <div className="form-section">
                <div className="form-section-title">E. Verification Target</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Minimum Received Nodes for True:</label>
                  <input type="number" value={verificationTarget} onChange={e=>setVerificationTarget(e.target.value)} min="1" max={numNodes} style={{ width: '60px', padding: '4px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--border-color)', color: '#fff' }} />
                </div>
              </div>
            </div>

            {/* D. Failure & Noise */}
            <div className="form-section">
              <div className="form-section-title">D. Failure & Noise Model</div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Message Drop Probability: <span>{(dropProb * 100).toFixed(0)}%</span>
                </label>
                <input type="range" min="0" max="1" step="0.05" value={dropProb} onChange={e=>setDropProb(e.target.value)} />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Failed Nodes (Comma separated IDs)</label>
                <input type="text" value={failedNodes} onChange={e=>setFailedNodes(e.target.value)} placeholder="0, 3, 5" style={{ width: '100%', padding: '6px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--border-color)', color: '#fff' }} />
              </div>
            </div>

          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose} style={{ width: '150px' }}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} style={{ width: '200px' }}>
            <Play size={16} /> Execute Matrix Protocol
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedConfigModal;
