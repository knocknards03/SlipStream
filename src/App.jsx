import { useState, useRef } from 'react';
import HazardOverlay from './components/HazardOverlay.jsx';
import StatusBar from './components/StatusBar.jsx';
import ETABanner from './components/ETABanner.jsx';
import MapArea from './components/MapArea.jsx';
import LogArea from './components/LogArea.jsx';
import ControlPanel from './components/ControlPanel.jsx';

export default function App() {
  const [blockedRoutes, setBlockedRoutes] = useState([]);
  const [activeRoute, setActiveRoute] = useState('A');
  const [logs, setLogs] = useState([
    { ts: '[00:00:01]', cls: 'ok', act: 'INIT', msg: ' mesh_node_id=0xA3F2 peers=4 sync=OK' },
    { ts: '[00:00:02]', cls: 'ok', act: 'ROUTE', msg: ' selected=A eta=10min latency=12ms' },
    { ts: '[00:00:03]', cls: 'ok', act: 'PKT', msg: ' rx from 0x9B11 — road_conditions: clear' },
  ]);
  const [hazardOverlay, setHazardOverlay] = useState({ isActive: false, message: '' });
  
  const times = { A: 10, B: 14, C: 18 };
  const logTime = useRef(4);

  const addLog = (act, msg, cls = '') => {
    const s = String(logTime.current).padStart(2, '0');
    logTime.current += 1;
    setLogs(prev => [...prev, { ts: `[00:00:${s}]`, cls, act, msg }]);
  };

  const getBestRoute = (currentBlocked) => {
    const order = ['A', 'B', 'C'];
    for (const r of order) {
      if (!currentBlocked.includes(r)) return r;
    }
    return null;
  };

  const handleSimulate = (route) => {
    if (blockedRoutes.includes(route)) return;
    
    const newBlocked = [...blockedRoutes, route];
    setBlockedRoutes(newBlocked);
    
    const peer = '0x' + Math.floor(Math.random() * 65535).toString(16).toUpperCase().padStart(4, '0');
    addLog('PKT', `  rx from ${peer} — type=hazard loc=Route_${route} sev=HIGH`, 'warn');
    addLog('PARSE', `  payload={"type":"hazard","location":"Route ${route}","severity":"HIGH","peer":"${peer}"}`);
    
    const newRoute = getBestRoute(newBlocked);
    const hazardNames = { A: 'POTHOLE CLUSTER', B: 'OIL SPILL' };
    const hazardMsg = `${hazardNames[route]} DETECTED · SWITCHING TO ROUTE ${newRoute || 'NONE'}`;
    
    setHazardOverlay({ isActive: true, message: hazardMsg });
    
    setTimeout(() => {
      setHazardOverlay(prev => ({ ...prev, isActive: false }));
    }, 1500);

    setTimeout(() => {
      setActiveRoute(newRoute);
      addLog('REROUTE', `  Route_${route} blocked → new_route=Route_${newRoute || 'NONE'} eta=${newRoute ? times[newRoute] + 'min' : 'N/A'}`, newRoute ? 'ok' : 'err');
      addLog('BROADCAST', `  hazard_alert relayed to 4 mesh peers`, 'ok');
    }, 300);
  };

  const handleReset = () => {
    setBlockedRoutes([]);
    setActiveRoute('A');
    addLog('RESET', '  all routes cleared, mesh re-synced', 'ok');
    addLog('PKT', `  rx from 0x${Math.floor(Math.random() * 65535).toString(16).toUpperCase()} — road_conditions: clear`, 'ok');
  };

  return (
    <div className="phone-frame" id="phone">
      <HazardOverlay message={hazardOverlay.message} isActive={hazardOverlay.isActive} />
      <StatusBar />
      <ETABanner route={activeRoute} times={times} />
      <MapArea activeRoute={activeRoute} blockedRoutes={blockedRoutes} />
      <LogArea logs={logs} />
      <ControlPanel onSimulate={handleSimulate} onReset={handleReset} blockedRoutes={blockedRoutes} />
    </div>
  );
}
