export default function StatusBar() {
  return (
    <div className="status-bar">
      <div className="status-left">
        <div className="mesh-icon">
          <div className="mesh-dot pulse" style={{ marginRight: '3px' }}></div>
          <div className="mesh-bar" style={{ height: '8px' }}></div>
          <div className="mesh-bar" style={{ height: '12px' }}></div>
          <div className="mesh-bar" style={{ height: '16px' }}></div>
          <div className="mesh-bar" style={{ height: '10px' }}></div>
        </div>
        <span className="mesh-label">MESH ACTIVE · 4 PEERS</span>
      </div>
      <div className="status-right">
        <div className="speed-pill"><span className="speed-val">45</span> km/h</div>
        <span className="battery">▮▮▮▯ 78%</span>
      </div>
    </div>
  );
}
