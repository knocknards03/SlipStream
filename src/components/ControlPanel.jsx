export default function ControlPanel({ onSimulate, onReset, blockedRoutes }) {
  return (
    <div className="control-panel">
      <div className="panel-label">MESH SIMULATION CONSOLE</div>
      <div className="btns">
        <button 
          className="sim-btn" 
          disabled={blockedRoutes.includes('A')} 
          onClick={() => onSimulate('A')}
        >
          <span className="btn-icon">⚠</span>
          Simulate Mesh Payload: Pothole on Route A
        </button>
        <button 
          className="sim-btn" 
          disabled={blockedRoutes.includes('B')} 
          onClick={() => onSimulate('B')}
        >
          <span className="btn-icon">🛢</span>
          Simulate Mesh Payload: Oil Spill on Route B
        </button>
        <button className="reset-btn" onClick={onReset}>
          ↺ Reset Route
        </button>
      </div>
    </div>
  );
}
