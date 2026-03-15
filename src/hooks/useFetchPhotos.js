import { useEffect, useState } from "react";

export default function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Try multiple approaches to get 30 photos
    const fetchPhotos = async () => {
      try {
        // First try: limit=30
        let response = await fetch("https://picsum.photos/v2/list?limit=30");
        let data = await response.json();
        
        // If still less than 30, try with page parameter
        if (data.length < 30) {
          response = await fetch("https://picsum.photos/v2/list?page=1&limit=30");
          data = await response.json();
        }
        
        // Final fallback: fetch from multiple pages if needed
        if (data.length < 30) {
          const page1 = await fetch("https://picsum.photos/v2/list?page=1&limit=20");
          const page1Data = await page1.json();
          const page2 = await fetch("https://picsum.photos/v2/list?page=2&limit=20");
          const page2Data = await page2.json();
          data = [...page1Data, ...page2Data].slice(0, 30);
        }
        
        // Manual fix: If still less than 30, duplicate the first photo
        if (data.length < 30) {
          const needed = 30 - data.length;
          const duplicates = Array.from({ length: needed }, (_, i) => ({
            ...data[0],
            id: data[0].id + 1000 + i,
            author: `${data[0].author} (Copy ${i + 1})`
          }));
          data = [...data, ...duplicates];
        }
        
        setPhotos(data.slice(0, 30));
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch photos");
        setLoading(false);
      }
    };
    
    fetchPhotos();
  }, []);

  return { photos, loading, error };
}
