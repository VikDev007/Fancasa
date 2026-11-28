import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { parseISO, isValid, format } from "date-fns";
import NewsModel from "../Homepage/FootballMatchModel/NewsModel";
import "./LandingPageComponent.css";

const LandingPageComponent = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/news");
        if (!response.ok) throw new Error("Failed to fetch news");

        const data = await response.json();
        const newsObjs = data.map((n) => NewsModel.fromJson(n));

        // Sort by latest published date
        newsObjs.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));

        setNews(newsObjs);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading news...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  if (!news.length) return <p className="text-center mt-10">No news found.</p>;

  const featured = news[0];
  const others = news.slice(1);

  const formatDate = (dateString) => {
    let parsedDate = parseISO(dateString);
    if (!isValid(parsedDate) && dateString.includes("-")) {
      const [day, month, year] = dateString.split("-");
      parsedDate = new Date(`${year}-${month}-${day}`);
    }
    return isValid(parsedDate) ? format(parsedDate, "PPP") : "Invalid date";
  };

  return (
    <div className="landing-container">
    

      {/* Featured News */}
      {featured && (
        <div className="featured-wrapper">
          <div className="featured-card">
            <Link to={`/news/${featured.id}`}>
              <img src={featured.imageUrl} alt={featured.title} className="featured-img" />
            </Link>
            <div className="featured-overlay">
              <Link to={`/news/${featured.id}`} className="featured-title">
                {featured.title}
              </Link>
              <p className="featured-description">
                {featured.description.length > 200
                  ? `${featured.description.slice(0, 200)}...`
                  : featured.description}
              </p>
              <span className="featured-date">{formatDate(featured.publishedDate)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Other News */}
      <div className="news-grid">
        {others.map((article) => (
          <div key={article.id} className="news-card">
            <Link to={`/news/${article.id}`}>
              {article.imageUrl ? (
                <img src={article.imageUrl} alt={article.title} className="news-img" />
              ) : (
                <div className="news-fallback">No Image</div>
              )}
            </Link>
            <div className="news-content">
              <Link to={`/news/${article.id}`} className="news-title">
                {article.title}
              </Link>
              <p className="news-description">
                {article.description.length > 120
                  ? `${article.description.slice(0, 120)}...`
                  : article.description}
              </p>
              <span className="news-date">{formatDate(article.publishedDate)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPageComponent;
