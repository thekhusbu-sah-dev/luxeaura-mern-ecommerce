const Loader = ({ text = 'Loading…', variant = 'spinner', count = 4 }) => {
  if (variant === 'skeleton') {
    return (
      <div className="lux-grid">
        {Array.from({ length: count }).map((_, idx) => (
          <div className="skeleton-card" key={idx}>
            <div className="skeleton-block" style={{ height: 300 }} />
            <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="skeleton-block" style={{ height: 18, width: '75%', borderRadius: 6 }} />
              <div className="skeleton-block" style={{ height: 16, width: '40%', borderRadius: 6 }} />
              <div className="skeleton-block" style={{ height: 38, width: '100%', borderRadius: 30, marginTop: 6 }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="loader-wrap">
      <div className="spinner" />
      {text && <span>{text}</span>}
    </div>
  );
};

export default Loader;
