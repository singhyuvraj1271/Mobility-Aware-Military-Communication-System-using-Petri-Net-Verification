import React from 'react';
import { Settings, Shield, Activity, RefreshCw, Play, Square, Settings2 } from 'lucide-react';

const SidePanel = ({ 
  config, 
  onConfigChange, 
  isRunning, 
  onStart, 
  onStop, 
  onReset,
  metrics,
  onVerify,
  isAdvancedMode,
  setAdvancedMode,
  onOpenAdvanced
}) => {
  return (
    <div className="side-panel">
      {/* Title Card */}
      <div className="panel-card">
        <h2 className="panel-title" style={{ fontSize: '1.1rem', marginBottom: 0 }}>
          <Shield size={20} />
          Military Comm System
        </h2>
        <div className="toggle-switch-container" style={{ marginTop: '12px' }}>
          <button className={`toggle-btn ${!isAdvancedMode ? 'active' : ''}`} onClick={() => setAdvancedMode(false)}>Basic</button>
          <button className={`toggle-btn ${isAdvancedMode ? 'active' : ''}`} onClick={() => setAdvancedMode(true)}>Advanced</button>
        </div>
      </div>

      {/* Input Panel */}
      <div className="panel-card">
        <h3 className="panel-title"><Settings size={16} /> {isAdvancedMode ? 'Matrix Controls' : 'Input Controls'}</h3>
        
        {isAdvancedMode ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', lineHeight: '1.4' }}>
              Advanced configurations allow direct topology overriding, specific probability failures, and precise pathfinding injections.
            </p>
            {!isRunning ? (
              <button className="btn btn-primary" onClick={onOpenAdvanced} style={{ padding: '16px' }}>
                <Settings2 size={16} /> Advanced Custom Input
              </button>
            ) : (
              <button className="btn btn-primary" onClick={onStop} style={{ padding: '16px', background: 'rgba(255, 51, 51, 0.2)', color: 'var(--accent-red)', borderColor: 'var(--accent-red)' }}>
                <Square size={16} /> Stop Protocol
              </button>
            )}
            <button className="btn btn-secondary" onClick={onReset} style={{ padding: '12px' }}>
              <RefreshCw size={16} /> Reset State
            </button>
          </div>
        ) : (
          <>
            <div className="input-group">
              <label>Total Soldiers (Nodes)</label>
              <input type="number" name="numNodes" value={config.numNodes} onChange={onConfigChange} min="5" max="100" disabled={isRunning} />
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Idle (Red)</label>
                <input type="number" name="idleNodes" value={config.idleNodes} onChange={onConfigChange} disabled={isRunning} />
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Active (Yellow)</label>
                <input type="number" name="activeNodes" value={config.activeNodes} onChange={onConfigChange} disabled={isRunning} />
              </div>
            </div>

            <div className="input-group">
              <label>Message Type</label>
              <select name="messageType" value={config.messageType} onChange={onConfigChange} disabled={isRunning}>
                <option value="Attack">Attack Directive</option>
                <option value="Move">Movement Orders</option>
                <option value="Alert">Enemy Alert</option>
              </select>
            </div>

            <div className="input-group">
              <label>Simulation Time Steps</label>
              <input type="number" name="simSteps" value={config.simSteps} onChange={onConfigChange} disabled={isRunning} />
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              {!isRunning ? (
                <button className="btn btn-primary" onClick={onStart} style={{ flex: 2 }}>
                  <Play size={16} /> Start
                </button>
              ) : (
                <button className="btn btn-primary" onClick={onStop} style={{ flex: 2, background: 'rgba(255, 51, 51, 0.2)', color: 'var(--accent-red)', borderColor: 'var(--accent-red)' }}>
                  <Square size={16} /> Stop
                </button>
              )}
              <button className="btn btn-secondary" onClick={onReset} style={{ flex: 1 }}>
                <RefreshCw size={16} /> 
              </button>
            </div>
          </>
        )}
      </div>

      {/* Verification Panel */}
      <div className="panel-card">
        <h3 className="panel-title"><Activity size={16} /> Target State Tracking</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button className="btn btn-secondary" onClick={() => onVerify()}>
            Check Status Target Match
          </button>
          
          {metrics.verificationResult !== null && (
            <div style={{ fontSize: '0.8rem', textAlign: 'center', marginBottom: '8px' }}>
              Result: <span className={metrics.verificationResult ? 'status-true status-badge' : 'status-false status-badge'}>
                {metrics.verificationResult ? 'TRUE' : 'FALSE'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Output Section */}
      <div className="panel-card">
        <h3 className="panel-title"><Activity size={16} /> Execution Output</h3>
        
        <div className="stat-box">
          <span className="stat-label">Nodes Reached</span>
          <span className="stat-value">{metrics.nodesReached}</span>
        </div>
        {metrics.targetSuccessNodes > 0 && (
          <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textAlign: 'right', marginTop: '-8px', marginBottom: '8px' }}>
            Target required: {metrics.targetSuccessNodes}
          </div>
        )}
        <div className="stat-box">
          <span className="stat-label">Comm Success</span>
          <span className="stat-value" style={{ color: metrics.percentSuccess > 80 ? 'var(--accent-green)' : 'var(--accent-yellow)' }}>
            {metrics.percentSuccess.toFixed(1)}%
          </span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Time Elapsed</span>
          <span className="stat-value" style={{ color: 'var(--text-primary)' }}>{metrics.timeTaken}s</span>
        </div>
      </div>
    </div>
  );
};

export default SidePanel;
