import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../AuthContext/AuthProvider"; // your auth context
import "./CommentComponent.css";

const CommentComponent = ({ newsId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const { user, token } = useContext(AuthContext); // assume you store token in context

  // Fetch comments only if user is logged in
  useEffect(() => {
    if (!newsId || !user) return; // ✅ don’t fetch without id or if not logged in

    const fetchComments = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/comments/${newsId}`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        if (res.ok) {
          const data = await res.json();
          setComments(data);
        }
        // Optional: silently ignore errors for non-logged-in users
      } catch (err) {
        // Only log if needed for debugging; else ignore
      }
    };

    fetchComments();
  }, [newsId, token, user]);

  // Submit new comment
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (!token) {
      alert("You must be logged in to comment.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8080/api/comments/${newsId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ text })
      });

      if (res.ok) {
        const newComment = await res.json();
        setComments((prev) => [newComment, ...prev]);
        setText("");
      }
    } catch (err) {
      // optional: ignore or show UI error instead of console.error
    }
  };

  return (
    <div className="comment-container">
      <h3>Comments</h3>

      {/* List Comments */}
      <ul className="comment-list">
        {comments.length > 0 ? (
          comments.map((c) => (
            <li key={c.id}>
              <strong>{c.username}:</strong> {c.text}
            </li>
          ))
        ) : (
          <p>No comments yet. Be the first to comment!</p>
        )}
      </ul>

      {/* Add Comment (only if logged in) */}
      {user ? (
        <form onSubmit={handleSubmit} className="comment-form">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment..."
          />
          <button type="submit">Post</button>
        </form>
      ) : (
        <p>You must be logged in to comment.</p>
      )}
    </div>
  );
};

export default CommentComponent;
