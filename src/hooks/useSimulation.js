import { useState, useEffect, useRef, useCallback } from 'react';

const WIDTH = 800;
const HEIGHT = 600;
const COMM_RADIUS = 150;

// Helper to calculate distance
const getDist = (p1, p2) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

const parsePaths = (str) => {
  const customPaths = {}; // { 'S1': [{x:10,y:20}, {x:50,y:50}] }
  if (!str || str.trim() === '') return customPaths;
  const lines = str.split('\n');
  lines.forEach(line => {
    try {
      const match = line.match(/(S\d+):\s*\[(.*)\]/);
      if (match) {
        const id = match[1];
        const pointsStr = match[2];
        const points = [];
        const pointMatches = pointsStr.match(/\((\d+),(\d+)\)/g);
        if (pointMatches) {
          pointMatches.forEach(p => {
            const coords = p.match(/\((\d+),(\d+)\)/);
            if (coords) points.push({ x: parseInt(coords[1], 10), y: parseInt(coords[2], 10) });
          });
        }
        if (points.length > 0) customPaths[id] = points;
      }
    } catch(e) { }
  });
  return customPaths;
};

export const useSimulation = (basicConfig, advConfig, isAdvancedMode, setMetrics, isModalOpen) => {
  const [isRunning, setIsRunning] = useState(false);
  
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [petriTokens, setPetriTokens] = useState({ idle: 0, active: 0, received: 0 });
  
  const simIntervalRef = useRef(null);
  const timeElapsedRef = useRef(0);
  const internalDataRef = useRef({ nodes: [], edges: [] });

  const initData = useCallback((cfgBasic = basicConfig, cfgAdv = advConfig) => {
    let newNodes = [];

    if (isAdvancedMode && cfgAdv) {
      // ADVANCED MODE INIT
      const failed = cfgAdv.failedNodes || [];
      const paths = parsePaths(cfgAdv.predefinedPaths);

      for (let i = 0; i < cfgAdv.nodeMatrix.length; i++) {
        const matNode = cfgAdv.nodeMatrix[i];
        const nId = matNode.id.replace('S', '');
        
        let type = matNode.state.toLowerCase();
        if (failed.includes(parseInt(nId, 10))) type = 'failed';

        const colorMap = { 'idle': 'rgba(255, 51, 51, 0.4)', 'active': 'rgba(252, 220, 0, 0.8)', 'received': 'rgba(57, 255, 20, 0.4)', 'failed': 'rgba(100, 100, 100, 0.6)' };
        const borderMap = { 'idle': '#ff3333', 'active': '#fcdc00', 'received': '#39ff14', 'failed': '#555555' };

        newNodes.push({
          data: { id: `n${nId}`, label: matNode.id, type, color: colorMap[type], borderColor: borderMap[type] },
          position: { x: matNode.x, y: matNode.y },
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          activeDuration: type === 'active' ? 0 : null,
          waypoints: paths[matNode.id] || null,
          currentWp: 0
        });
      }
    } else {
      // BASIC MODE INIT
      const total = parseInt(cfgBasic.numNodes, 10);
      let actCtr = 0;
      for (let i = 0; i < total; i++) {
        const type = actCtr < cfgBasic.activeNodes ? 'active' : 'idle';
        if (type === 'active') actCtr++;

        const colorMap = { 'idle': 'rgba(255, 51, 51, 0.4)', 'active': 'rgba(252, 220, 0, 0.4)', 'received': 'rgba(57, 255, 20, 0.4)' };
        const borderMap = { 'idle': '#ff3333', 'active': '#fcdc00', 'received': '#39ff14' };

        newNodes.push({
          data: { id: `n${i}`, label: `S-${i}`, type, color: colorMap[type], borderColor: borderMap[type] },
          position: { x: Math.random() * WIDTH, y: Math.random() * HEIGHT },
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          activeDuration: type === 'active' ? 0 : null,
          waypoints: null,
          currentWp: 0
        });
      }
    }

    internalDataRef.current.nodes = newNodes;
    internalDataRef.current.edges = [];
    timeElapsedRef.current = 0;

    // Set metrics target based on advanced vs basic mode
    const target = isAdvancedMode && cfgAdv ? cfgAdv.verificationTarget : (cfgBasic.numNodes || 20);
    setMetrics(prev => ({ ...prev, targetSuccessNodes: target, verificationResult: null }));

    updateGraphState();
  }, [basicConfig, advConfig, isAdvancedMode, setMetrics]);

  const updateGraphState = () => {
    const currentNodes = internalDataRef.current.nodes;
    const currentEdges = internalDataRef.current.edges;
    
    const cyNodes = currentNodes.map(n => ({ data: { ...n.data }, position: { ...n.position } }));
    const cyEdges = currentEdges.map(e => ({ data: { ...e } }));

    setNodes(cyNodes);
    setEdges(cyEdges);

    const idleCount = currentNodes.filter(n => n.data.type === 'idle').length;
    const activeCount = currentNodes.filter(n => n.data.type === 'active').length;
    const receivedCount = currentNodes.filter(n => n.data.type === 'received').length;
    const validTotal = currentNodes.length - currentNodes.filter(n => n.data.type === 'failed').length;
    
    setPetriTokens({ idle: idleCount, active: activeCount, received: receivedCount });

    setMetrics(prev => {
      // Only compute and show output if simulation has actually progressed
      if (timeElapsedRef.current === 0) {
        return {
          ...prev,
          nodesReached: 0,
          percentSuccess: 0,
          timeTaken: 0,
          verificationResult: null
        };
      }

      const isMet = receivedCount >= prev.targetSuccessNodes;
      return {
        ...prev,
        nodesReached: receivedCount,
        percentSuccess: validTotal > 0 ? (receivedCount / validTotal) * 100 : 0,
        timeTaken: parseFloat((timeElapsedRef.current / 10).toFixed(1)),
        verificationResult: isMet ? true : (prev.verificationResult === true ? true : null)
      }
    });
  };

  const simStep = () => {
    let ns = internalDataRef.current.nodes;
    let newEdges = [];

    // Mobility Control Check
    const cfgA = advConfig || {};
    const useWaypoint = isAdvancedMode && cfgA.mobilityType === 'Predefined Path';
    const dropProb = isAdvancedMode ? (cfgA.dropProb || 0) : 0;
    const useCustomGraph = isAdvancedMode && cfgA.useCustomGraph && cfgA.adjMatrix;

    // Move nodes
    ns.forEach(n => {
      if (useWaypoint && n.waypoints && n.waypoints.length > 0) {
        // Linearly interpolate towards waypoint
        const target = n.waypoints[n.currentWp];
        if (target) {
          const dx = target.x - n.position.x;
          const dy = target.y - n.position.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          
          if (dist < 5) {
            // Reached waypoint, advance if possible else freeze
            if (n.currentWp < n.waypoints.length - 1) n.currentWp++;
            else { n.vx = 0; n.vy = 0; }
          } else {
            // Move toward target
            n.vx = (dx / dist) * 2;
            n.vy = (dy / dist) * 2;
          }
        }
      } else if (useWaypoint && !n.waypoints) {
        // Predefined path chosen but no path defined, freeze.
        n.vx = 0; n.vy = 0;
      }
      
      n.position.x += n.vx;
      n.position.y += n.vy;

      if (!useWaypoint) {
        // Bounce off walls for random movement
        if (n.position.x < 0 || n.position.x > WIDTH) n.vx *= -1;
        if (n.position.y < 0 || n.position.y > HEIGHT) n.vy *= -1;
      }
    });

    // Handle Adj Matrix / Custom Connectivities
    for (let i = 0; i < ns.length; i++) {
        if (ns[i].data.type === 'failed') continue;

        for (let j = i + 1; j < ns.length; j++) {
            if (ns[j].data.type === 'failed') continue;

            const idxI = parseInt(ns[i].data.id.replace('n',''), 10);
            const idxJ = parseInt(ns[j].data.id.replace('n',''), 10);

            // Is connected?
            let isConn = false;
            if (useCustomGraph) {
                // Must ensure matrix boundaries
                if (cfgA.adjMatrix[idxI] && cfgA.adjMatrix[idxI][idxJ] === 1) isConn = true;
            } else {
               const dist = getDist(ns[i].position, ns[j].position);
               if (dist < COMM_RADIUS) isConn = true;
            }

            if (isConn) {
                // Message Pass attempt
                let isActiveEdge = false;
                
                // If drop probability fails us, ignore the conversion
                const packetSuccess = Math.random() >= dropProb;

                if (packetSuccess) {
                  if (ns[i].data.type === 'active' && ns[j].data.type === 'idle') {
                      ns[j].data.type = 'active';
                      ns[j].activeDuration = 0;
                      isActiveEdge = true;
                  } else if (ns[j].data.type === 'active' && ns[i].data.type === 'idle') {
                      ns[i].data.type = 'active';
                      ns[i].activeDuration = 0;
                      isActiveEdge = true;
                  } else if (ns[i].data.type === 'active' || ns[j].data.type === 'active') {
                      isActiveEdge = true; 
                  }
                }

                newEdges.push({
                    id: `e${ns[i].data.id}-${ns[j].data.id}`,
                    source: ns[i].data.id,
                    target: ns[j].data.id,
                    classes: isActiveEdge ? 'active' : ''
                });
            }
        }
    }

    // Decay States
    ns.forEach(n => {
      if (n.data.type === 'active') {
        n.activeDuration++;
        if (n.activeDuration > 30) n.data.type = 'received';
      }
      
      const colorMap = { 'idle': 'rgba(255, 51, 51, 0.4)', 'active': 'rgba(252, 220, 0, 0.8)', 'received': 'rgba(57, 255, 20, 0.6)', 'failed': 'rgba(100, 100, 100, 0.6)' };
      const borderMap = { 'idle': '#ff3333', 'active': '#fcdc00', 'received': '#39ff14', 'failed': '#555555' };
      
      n.data.color = colorMap[n.data.type];
      n.data.borderColor = borderMap[n.data.type];
    });

    internalDataRef.current.nodes = ns;
    internalDataRef.current.edges = newEdges;
    
    timeElapsedRef.current += 1;
    
    // Debug logging as requested
    console.log(`Step ${timeElapsedRef.current} Running`);
    const receivedCount = ns.filter(n => n.data.type === 'received').length;
    console.log(`Nodes Reached: ${receivedCount}`);

    updateGraphState();
    
    // Stop if all valid nodes have received the message, or generic simSteps limit reached
    const validNodes = ns.filter(n => n.data.type !== 'failed');
    const allDone = validNodes.length > 0 && validNodes.every(n => n.data.type === 'received');
    const limit = isAdvancedMode ? Infinity : (basicConfig.simSteps || 100);
    
    if (allDone || timeElapsedRef.current > limit) {
      stopSimulation();
    }
  };

  const startSimulation = () => {
    if (isRunning) return;
    
    // Reset output and state on start
    console.log("Simulation Started");
    initData();
    
    setIsRunning(true);
    simIntervalRef.current = setInterval(simStep, 100);
  };

  const stopSimulation = () => {
    setIsRunning(false);
    if (simIntervalRef.current) clearInterval(simIntervalRef.current);
  };

  const resetSimulation = (cfgB, cfgA) => {
    stopSimulation();
    initData(cfgB || basicConfig, cfgA || advConfig);
  };

  useEffect(() => {
    if (!isModalOpen && internalDataRef.current.nodes.length === 0) {
        initData();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdvancedMode]);

  return {
    isRunning,
    startSimulation,
    stopSimulation,
    resetSimulation,
    nodes,
    edges,
    petriTokens
  };
};
