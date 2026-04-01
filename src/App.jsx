import { useState } from 'react';
import SidePanel from './components/SidePanel';
import MainArea from './components/MainArea';
import AdvancedConfigModal from './components/AdvancedConfigModal';
import { useSimulation } from './hooks/useSimulation';

function App() {
  const [isAdvancedMode, setAdvancedMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Basic Mode Config
  const [config, setConfig] = useState({
    numNodes: 20,
    idleNodes: 15,
    activeNodes: 5,
    messageType: 'Alert',
    simSteps: 100,
  });

  // Advanced Mode Config (Will be populated by modal)
  const [advancedConfig, setAdvancedConfig] = useState(null);

  // State mapping for Petri net & Metrics
  const [metrics, setMetrics] = useState({
    nodesReached: 0,
    percentSuccess: 0,
    timeTaken: 0,
    verificationResult: null,
    targetSuccessNodes: 0
  });

  const [activeTab, setActiveTab] = useState('simulation');
  
  // Custom hook for simulation logic
  const { 
    isRunning, 
    startSimulation, 
    stopSimulation, 
    resetSimulation,
    nodes,
    edges,
    petriTokens
  } = useSimulation(config, advancedConfig, isAdvancedMode, setMetrics, isModalOpen);

  const handleBasicConfigChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: name === 'messageType' ? value : parseInt(value, 10) || 0
    }));
  };

  const handleAdvancedConfigSubmit = (newConfig) => {
    setAdvancedConfig(newConfig);
    setIsModalOpen(false);
    
    // Auto reset and run
    resetSimulation(config, newConfig);
  };

  const checkVerification = () => {
    const receivedNodesCount = petriTokens.received;
    const target = isAdvancedMode && advancedConfig 
      ? advancedConfig.verificationTarget 
      : config.numNodes; // Basic mode defaults to Reachability (all nodes)

    setMetrics(prev => ({ ...prev, verificationResult: receivedNodesCount >= target }));
  };

  return (
    <div className="app-container">
      <SidePanel 
        config={config} 
        onConfigChange={handleBasicConfigChange}
        isRunning={isRunning}
        onStart={() => startSimulation()}
        onStop={stopSimulation}
        onReset={() => resetSimulation(config, advancedConfig)}
        metrics={metrics}
        onVerify={checkVerification}
        isAdvancedMode={isAdvancedMode}
        setAdvancedMode={setAdvancedMode}
        onOpenAdvanced={() => setIsModalOpen(true)}
      />
      
      <MainArea 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        nodes={nodes}
        edges={edges}
        petriTokens={petriTokens}
      />

      <AdvancedConfigModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAdvancedConfigSubmit}
      />
    </div>
  );
}

export default App;
