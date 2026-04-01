import React from 'react';
import SimulationGraph from './SimulationGraph';
import PetriNetGraph from './PetriNetGraph';
import Concepts from './Concepts';
import Documentation from './Documentation';

const MainArea = ({ activeTab, setActiveTab, nodes, edges, petriTokens }) => {
  return (
    <div className="main-content">
      <div className="tabs-container">
        <div 
          className={`tab ${activeTab === 'concepts' ? 'active' : ''}`}
          onClick={() => setActiveTab('concepts')}
        >
          Concepts
        </div>
        <div 
          className={`tab ${activeTab === 'documentation' ? 'active' : ''}`}
          onClick={() => setActiveTab('documentation')}
        >
          Documentation
        </div>
        <div 
          className={`tab ${activeTab === 'simulation' ? 'active' : ''}`}
          onClick={() => setActiveTab('simulation')}
        >
          Simulation Output
        </div>
        <div 
          className={`tab ${activeTab === 'petrinet' ? 'active' : ''}`}
          onClick={() => setActiveTab('petrinet')}
        >
          Petri Net
        </div>
      </div>

      <div className="tab-content" style={{ padding: (activeTab === 'concepts' || activeTab === 'documentation') ? '24px' : '0' }}>
        {activeTab === 'concepts' && <Concepts />}
        {activeTab === 'documentation' && <Documentation />}
        {activeTab === 'simulation' && <SimulationGraph nodes={nodes} edges={edges} />}
        {activeTab === 'petrinet' && <PetriNetGraph tokens={petriTokens} />}
      </div>
    </div>
  );
};

export default MainArea;
