import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { parseISO, isValid, format } from "date-fns";
import NewsModel from "../Homepage/FootballMatchModel/NewsModel";
import "./NewsComponent.css";
import { Pagination } from "./Pagination";
import CommentComponent from "./CommentComponent";

// React Share components
import {
  EmailShareButton,
  WhatsappShareButton,
  FacebookShareButton,
  FacebookMessengerShareButton,
} from "react-share";
import {
  EmailIcon,
  WhatsappIcon,
  FacebookIcon,
  FacebookMessengerIcon,
} from "react-share";

const NewsComponent = () => {
  const { id } = useParams(); 
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  const itemsPerPage = 1;

  useEffect(() => {
    const fetchNews = async () => {
      try {
        let response;
        if (id) {
          response = await fetch(`http://localhost:8080/api/news/${id}`);
        } else {
          response = await fetch("http://localhost:8080/api/news");
        }

        if (!response.ok) throw new Error("Failed to fetch news");

        const data = await response.json();

        const newsObjs = Array.isArray(data)
          ? data.map((n) => NewsModel.fromJson(n))
          : [NewsModel.fromJson(data)];

        if (!id) {
          newsObjs.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
        }

        setNews(newsObjs);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading news...</p>;
  if (!news.length) return <p className="text-center mt-10">No news found.</p>;

  const totalPages = Math.ceil(news.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentNews = news.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const formatDate = (dateString) => {
    let parsedDate = parseISO(dateString);
    if (!isValid(parsedDate) && dateString.includes("-")) {
      const [day, month, year] = dateString.split("-");
      parsedDate = new Date(`${year}-${month}-${day}`);
    }
    return isValid(parsedDate) ? format(parsedDate, "PPP") : "Invalid date";
  };

  const openShareModal = (newsItem) => {
    setSelectedNews(newsItem);
    setShareModalOpen(true);
  };

  const closeShareModal = () => {
    setShareModalOpen(false);
    setSelectedNews(null);
  };

  return (
    <div className="News-container">
      {currentNews.map((item) => (
        <div key={item.id} className="news-item">
          <h2 className="news-title">{item.title}</h2>
          {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="news-image" />}
          <p className="news-description">{item.description}</p>
          <p className="publishedDate">Date: {formatDate(item.publishedDate)}</p>

          <CommentComponent newsId={item.id} />

          {/* Share button */}
          <button className="share-btn" onClick={() => openShareModal(item)}>
            Share
          </button>
        </div>
      ))}

      {!id && (
        <Pagination currentPage={currentPage} totalPages={totalPages} paginate={paginate} />
      )}

      {/* Share Modal */}
      {shareModalOpen && selectedNews && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Share this News</h3>
            <div className="share-options">
              <EmailShareButton url={window.location.href} subject={selectedNews.title}>
                <EmailIcon size={40} round />
              </EmailShareButton>

              <WhatsappShareButton url={window.location.href} title={selectedNews.title}>
                <WhatsappIcon size={40} round />
              </WhatsappShareButton>

              <FacebookShareButton url={window.location.href} quote={selectedNews.title}>
                <FacebookIcon size={40} round />
              </FacebookShareButton>

              <FacebookMessengerShareButton url={window.location.href} appId="YOUR_APP_ID">
                <FacebookMessengerIcon size={40} round />
              </FacebookMessengerShareButton>
            </div>
            <button className="close-btn" onClick={closeShareModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsComponent;
