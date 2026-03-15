import { useState, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";

const Gallery = ({ toggleFav }) => {
  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((p) =>
      p.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '2px solid #3b82f6',
          borderTop: '2px solid transparent',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <div style={{
          color: '#ef4444',
          fontSize: '18px',
          backgroundColor: '#fef2f2',
          padding: '16px 24px',
          borderRadius: '8px'
        }}>
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '32px 16px'
      }}>
        <div style={{ marginBottom: '56px' }}>
          <div style={{
            maxWidth: '672px',
            margin: '0 auto'
          }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="🔍 Search photos by author name..."
                style={{
                  width: '100%',
                  padding: '16px 24px',
                  fontSize: '18px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  outline: 'none',
                  backgroundColor: 'white',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.2s'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
                }}
                onChange={handleSearch}
                value={search}
              />
              {search && (
                <div style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}>
                  <span style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    backgroundColor: '#f3f4f6',
                    padding: '4px 12px',
                    borderRadius: '9999px'
                  }}>
                    {filteredPhotos.length} results
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div 
          className="photo-grid"
        >
          {filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              toggleFav={toggleFav}
            />
          ))}
        </div>

        {filteredPhotos.length === 0 && !loading && !error && (
          <div style={{
            textAlign: 'center',
            padding: '48px 0',
            color: '#6b7280'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📷</div>
            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#111827', marginBottom: '8px' }}>
              No photos found
            </h3>
            <p>
              No photos matching "{search}" were found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
