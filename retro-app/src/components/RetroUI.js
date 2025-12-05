export default function RetroUI({ fps }) {
  return (
    <>
      {/* Scanline effect */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 0, 0.03) 2px, rgba(0, 255, 0, 0.03) 4px)',
          pointerEvents: 'none',
          zIndex: 10
        }}
      />

      {/* CRT effect */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 100px rgba(0, 0, 0, 0.8), inset 0 0 200px rgba(0, 0, 0, 0.5)',
          pointerEvents: 'none',
          zIndex: 10
        }}
      />

      {/* Vignette */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, transparent 40%, rgba(0, 0, 0, 0.8) 100%)',
          pointerEvents: 'none',
          zIndex: 10
        }}
      />

      {/* Top UI */}
      <div 
        style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          color: '#00ff00',
          fontSize: '0.875rem',
          zIndex: 20
        }}
      >
        <div 
          style={{
            marginBottom: '0.5rem',
            animation: 'pulse 2s infinite'
          }}
        >
          ● REC
        </div>
        <div style={{ opacity: 0.7 }}>SYSTEM ONLINE</div>
      </div>

      {/* Bottom UI */}
      <div 
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '2rem',
          right: '2rem',
          color: '#00ff00',
          fontSize: '0.75rem',
          opacity: 0.7,
          zIndex: 20
        }}
      >
        <div 
          style={{
            border: '1px solid #00ff00',
            padding: '1rem'
          }}
        >
          <div>RETRO CONSOLE v1.0</div>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '0.25rem' }}>
            <span>CPU: 100%</span>
            <span>MEM: 64K</span>
            <span>FPS: {fps}</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </>
  );
}