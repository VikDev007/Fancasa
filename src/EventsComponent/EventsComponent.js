import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import EventMap from "./EventMap";
import EventModel from "../Homepage/FootballMatchModel/EventModel";
import { AuthContext } from "../AuthContext/AuthProvider";
import "./EventsComponent.css";

const formatDateTime = (datetimeStr) => {
  if (!datetimeStr) return "";
  const date = new Date(datetimeStr);
  const options = { 
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit" 
  };
  return date.toLocaleString("en-IN", options);
};

export default function EventsComponent() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { loggedIn } = useContext(AuthContext);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/events");
        if (!res.ok) {
          const text = await res.text();
          console.error("Failed to fetch events:", text);
          setError("Failed to load events.");
          setEvents([]);
          setLoading(false);
          return;
        }
        const text = await res.text();
        const data = text ? JSON.parse(text) : [];
        setEvents(data.map(e => EventModel.fromJson(e)));
        setLoading(false);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Something went wrong while fetching events.");
        setEvents([]);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleBookClick = (eventId) => {
    if (!loggedIn) {
   
      navigate("/login");
      return;
    }
    navigate(`/event-payment/${eventId}`);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (events.length === 0) return <p>No events available.</p>;

  return (
    <div className="events-container">
      <h1 className="hero-title">⚽ Events</h1>
      {events.map((event) => (
        <div key={event.id} className="event-card">

          {event.imageUrl && (
            <div className="event-image">
              <img src={event.imageUrl} alt={event.name} />
            </div>
          )}

          <div className="Event-Info">
            <h3>{event.name}</h3>
            <p>{event.description}</p>
            <p><strong>Event Time</strong></p>
            <p>Start: {formatDateTime(event.startTime)}</p>
            <p>End: {formatDateTime(event.endTime)}</p>
          </div>

          <EventMap event={event} />

          <button 
            className="button" 
            onClick={() => handleBookClick(event.id)}
          >
            Book
          </button>
        </div>
      ))}
    </div>
  );
}
