import { useEffect, useRef } from 'react';

export default function LogArea({ logs }) {
  const logRef = useRef(null);
  
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="log-area" id="logArea" ref={logRef}>
      {logs.map((log, index) => (
        <div className="log-entry" key={index}>
          <span className="ts">{log.ts} </span>
          <span className={log.cls}>{log.act}</span>
          {log.msg}
        </div>
      ))}
    </div>
  );
}
