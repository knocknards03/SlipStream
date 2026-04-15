export default function ETABanner({ route, times }) {
  const names = { A: 'MAIN ARTERIAL', B: 'SIDE STREET', C: 'ALLEY' };
  
  if (!route) {
    return (
      <div className="eta-banner">
        <div className="eta-left">
          <span className="eta-label">ETA</span>
          <span className="eta-value" id="etaValue">— min</span>
          <span className="eta-route" id="etaRoute" style={{ color: '#ff2020' }}>
            ⛔ NO CLEAR ROUTE
          </span>
        </div>
        <div className="eta-right">
          <div className="dest-label">DESTINATION</div>
          <div className="dest-name">Tech Hub Plaza</div>
        </div>
      </div>
    );
  }

  return (
    <div className="eta-banner">
      <div className="eta-left">
        <span className="eta-label">ETA</span>
        <span className="eta-value" id="etaValue">{times[route]} min</span>
        <span className="eta-route" id="etaRoute" style={{ color: '#39ff14' }}>
          ▶ ROUTE {route} — {names[route]}
        </span>
      </div>
      <div className="eta-right">
        <div className="dest-label">DESTINATION</div>
        <div className="dest-name">Tech Hub Plaza</div>
      </div>
    </div>
  );
}
