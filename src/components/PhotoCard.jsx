const PhotoCard = ({ photo, toggleFav }) => {
  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      transition: 'box-shadow 0.3s',
      background: 'white'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
    }}
    >
      <img 
        src={photo.download_url} 
        alt={photo.author}
        style={{
          width: '100%',
          height: '192px',
          objectFit: 'cover'
        }}
      />
      <div style={{ padding: '16px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <div style={{ flex: 1, marginRight: '12px' }}>
            <p style={{
              fontWeight: '600',
              color: '#111827',
              fontSize: '16px',
              lineHeight: '1.25',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {photo.author}
            </p>
          </div>
          <button 
            onClick={() => toggleFav(photo)}
            style={{
              fontSize: '24px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              padding: '8px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1) rotate(12deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
            }}
            aria-label="Toggle favourite"
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
