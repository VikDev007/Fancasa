import React, { useEffect, useState } from "react";
import "./PodcastComponent.css";

const PodcastsComponent = () => {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch podcasts from backend
  const fetchPodcasts = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/podcasts");
      if (!res.ok) throw new Error("Failed to fetch podcasts");
      const data = await res.json();
      setPodcasts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPodcasts();
  }, []);

  // 🔹 Convert YouTube link to embeddable URL
  const getYoutubeEmbedUrl = (url) => {
    try {
      const urlObj = new URL(url);
      if (urlObj.hostname.includes("youtube.com")) {
        const videoId = urlObj.searchParams.get("v");
        return `https://www.youtube.com/embed/${videoId}`;
      } else if (urlObj.hostname.includes("youtu.be")) {
        return `https://www.youtube.com/embed${urlObj.pathname}`;
      }
    } catch (err) {
      console.error("Invalid YouTube URL", err);
    }
    return null;
  };

  return (
    <div className="podcasts-container">
      <h2>🎙️ Latest Podcasts</h2>

      {loading ? (
        <p>Loading podcasts...</p>
      ) : podcasts.length === 0 ? (
        <p>No podcasts available.</p>
      ) : (
        <div className="podcast-grid">
          {podcasts.map((p) => (
            <div key={p.id} className="podcast-card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>

              {/* Local video playback */}
              {p.videoUrl && !p.youtubeUrl && (
                <video width="100%" height="240" controls>
                  <source src={`http://localhost:8080/${p.videoUrl}`} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}

              {/* YouTube embed */}
              {p.youtubeUrl && (
                <iframe
                  width="100%"
                  height="240"
                  src={getYoutubeEmbedUrl(p.youtubeUrl)}
                  title={p.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PodcastsComponent;
