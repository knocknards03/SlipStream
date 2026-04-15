export default function MapArea({ activeRoute, blockedRoutes }) {
  const routes = ['A', 'B', 'C'];
  
  const getLineStyle = (r) => {
    const isActive = r === activeRoute;
    const isHazard = blockedRoutes.includes(r) && r === 'A';
    const isOil = blockedRoutes.includes(r) && r === 'B';
    
    let color = r === 'A' ? '#1e1e1e' : r === 'B' ? '#1e1e1e' : '#141414';
    let width = r === 'A' ? '2' : '1.5';
    let filter = '';
    let opacity = '0.7';

    if (isActive) {
      color = '#39ff14';
      width = '3.5';
      filter = 'url(#glow-green)';
      opacity = '0.9';
    } else if (isHazard) {
      color = '#ff2020';
      width = '3';
      filter = 'url(#glow-red)';
    } else if (isOil) {
      color = '#ff6b00';
      width = '3';
      filter = 'url(#glow-orange)';
    }
    
    return { color, width, filter, opacity };
  };

  const getNodeStyle = (r) => {
    const isActive = r === activeRoute;
    const isHazard = blockedRoutes.includes(r) && r === 'A';
    const isOil = blockedRoutes.includes(r) && r === 'B';
    const isBlocked = blockedRoutes.includes(r);
    
    let stroke = '#2a2a2a';
    if (isActive) stroke = '#39ff14';
    else if (isBlocked) stroke = isHazard ? '#ff2020' : '#ff6b00';
    
    let strokeWidth = (isActive || isBlocked) ? '2.5' : '1.5';
    let fill = '#555';
    if (isActive) fill = '#39ff14';
    else if (isBlocked) fill = isHazard ? '#ff2020' : '#ff6b00';

    return { stroke, strokeWidth, fill };
  };

  return (
    <div className="map-area">
      <svg viewBox="0 0 366 310" xmlns="http://www.w3.org/2000/svg" id="mapSvg">
        <defs>
          <filter id="glow-green">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-red">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-orange">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* GRID BACKGROUND */}
        <g opacity="0.06">
          <line x1="0" y1="0" x2="0" y2="310" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="61" y1="0" x2="61" y2="310" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="122" y1="0" x2="122" y2="310" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="183" y1="0" x2="183" y2="310" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="244" y1="0" x2="244" y2="310" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="305" y1="0" x2="305" y2="310" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="0" y1="0" x2="366" y2="0" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="0" y1="62" x2="366" y2="62" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="0" y1="124" x2="366" y2="124" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="0" y1="186" x2="366" y2="186" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="0" y1="248" x2="366" y2="248" stroke="#39ff14" strokeWidth="0.5" />
          <line x1="0" y1="310" x2="366" y2="310" stroke="#39ff14" strokeWidth="0.5" />
        </g>

        {/* ROUTE LINES */}
        <path d="M 60 240 Q 60 140 183 110" stroke={getLineStyle('A').color} strokeWidth={getLineStyle('A').width} fill="none" strokeLinecap="round" filter={getLineStyle('A').filter} opacity={getLineStyle('A').opacity} />
        <path d="M 183 110 Q 280 90 306 80" stroke={getLineStyle('A').color} strokeWidth={getLineStyle('A').width} fill="none" strokeLinecap="round" filter={getLineStyle('A').filter} opacity={getLineStyle('A').opacity} />

        <path d="M 60 240 Q 100 200 183 175" stroke={getLineStyle('B').color} strokeWidth={getLineStyle('B').width} fill="none" strokeLinecap="round" filter={getLineStyle('B').filter} opacity={getLineStyle('B').opacity} />
        <path d="M 183 175 Q 260 155 306 80" stroke={getLineStyle('B').color} strokeWidth={getLineStyle('B').width} fill="none" strokeLinecap="round" filter={getLineStyle('B').filter} opacity={getLineStyle('B').opacity} />

        <path d="M 60 240 Q 140 268 183 250" stroke={getLineStyle('C').color} strokeWidth={getLineStyle('C').width} fill="none" strokeLinecap="round" filter={getLineStyle('C').filter} opacity={getLineStyle('C').opacity} />
        <path d="M 183 250 Q 310 240 306 80" stroke={getLineStyle('C').color} strokeWidth={getLineStyle('C').width} fill="none" strokeLinecap="round" filter={getLineStyle('C').filter} opacity={getLineStyle('C').opacity} />

        {/* HAZARD ICONS */}
        {blockedRoutes.includes('A') && (
          <g>
            <circle cx="120" cy="175" r="12" fill="#ff2020" opacity="0.9" />
            <text x="120" y="180" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold">!</text>
          </g>
        )}
        {blockedRoutes.includes('B') && (
          <g>
            <circle cx="183" cy="185" r="12" fill="#ff6b00" opacity="0.9" />
            <text x="183" y="190" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold">!</text>
          </g>
        )}

        {/* NODE: CURRENT LOCATION */}
        <circle cx="60" cy="240" r="14" fill="#0a0a0a" stroke="#39ff14" strokeWidth="2" />
        <circle cx="60" cy="240" r="6" fill="#39ff14" />
        <circle cx="60" cy="240" r="20" fill="none" stroke="#39ff14" strokeWidth="1" opacity="0.3" />
        <text x="60" y="268" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="8" fill="#39ff14">YOU</text>

        {/* NODE: ROUTE A JUNCTION */}
        <circle cx="183" cy="110" r="10" fill="#0a0a0a" stroke={getNodeStyle('A').stroke} strokeWidth={getNodeStyle('A').strokeWidth} />
        <text x="183" y="114" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill={getNodeStyle('A').fill} fontWeight="bold">A</text>
        <text x="183" y="100" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill="#666">MAIN</text>

        {/* NODE: ROUTE B JUNCTION */}
        <circle cx="183" cy="175" r="10" fill="#0a0a0a" stroke={getNodeStyle('B').stroke} strokeWidth={getNodeStyle('B').strokeWidth} />
        <text x="183" y="179" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill={getNodeStyle('B').fill} fontWeight="bold">B</text>
        <text x="175" y="195" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill="#444">SIDE</text>

        {/* NODE: ROUTE C JUNCTION */}
        <circle cx="183" cy="250" r="9" fill="#0a0a0a" stroke={getNodeStyle('C').stroke} strokeWidth={getNodeStyle('C').strokeWidth} />
        <text x="183" y="254" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill={getNodeStyle('C').fill} fontWeight="bold">C</text>
        <text x="183" y="270" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill="#333">ALLEY</text>

        {/* NODE: DESTINATION */}
        <polygon points="306,65 320,90 292,90" fill="#0a0a0a" stroke={activeRoute ? '#39ff14' : '#555'} strokeWidth="2" />
        <circle cx="306" cy="80" r="4" fill="#39ff14" />
        <text x="306" y="102" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="7" fill="#39ff14">DEST</text>

        {/* ROUTE LABELS */}
        <text x="95" y="168" fontFamily="'JetBrains Mono'" fontSize="8" fill={activeRoute === 'A' ? '#39ff14' : blockedRoutes.includes('A') ? '#ff2020' : '#333'} opacity="0.8">10 min</text>
        <text x="210" y="172" fontFamily="'JetBrains Mono'" fontSize="8" fill={activeRoute === 'B' ? '#39ff14' : blockedRoutes.includes('B') ? '#ff6b00' : '#333'}>14 min</text>
        <text x="210" y="255" fontFamily="'JetBrains Mono'" fontSize="8" fill={activeRoute === 'C' ? '#39ff14' : blockedRoutes.includes('C') ? '#ff2020' : '#222'}>18 min</text>
      </svg>
    </div>
  );
}
