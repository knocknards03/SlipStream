export default function HazardOverlay({ message, isActive }) {
  return (
    <div className={`hazard-overlay ${isActive ? 'active' : ''}`} id="hazardOverlay">
      <div className="hazard-icon">⚠</div>
      <div className="hazard-title">HAZARD AHEAD<br />REROUTING</div>
      <div className="hazard-sub" id="hazardMsg">{message}</div>
    </div>
  );
}
