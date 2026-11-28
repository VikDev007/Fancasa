import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import "./Admin.css";

const Admin = () => {
  const { token } = useContext(AuthContext);

  // ---------------- Product Upload States ----------------
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [offer, setOffer] = useState("");
  const [quantity, setQuantity] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [preview, setPreview] = useState(null);

  // ---------------- Podcast States ----------------
  const [podcasts, setPodcasts] = useState([]);
  const [podcastTitle, setPodcastTitle] = useState("");
  const [podcastDesc, setPodcastDesc] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [youtubeUrl, setYoutubeUrl] = useState("");

  // ---------------- Event Upload States ----------------
  const [eventName, setEventName] = useState("");
const [eventDescription, setEventDescription] = useState("");
const [eventImageFile, setEventImageFile] = useState(null);
const [eventImageUrl, setEventImageUrl] = useState("");
const [eventPreview, setEventPreview] = useState(null);
const [startTime, setStartTime] = useState("");
const [endTime, setEndTime] = useState("");
const [latitude, setLatitude] = useState("");
const [longitude, setLongitude] = useState("");


// ---------------- News Upload States ----------------
const [newsTitle, setNewsTitle] = useState("");
const [newsDescription, setNewsDescription] = useState("");
const [newsPublishedDate, setNewsPublishedDate] = useState("");
const [newsImageFile, setNewsImageFile] = useState(null);
const [newsImageUrl, setNewsImageUrl] = useState("");
const [newsPreview, setNewsPreview] = useState(null);

  // ---------------- File Handlers ----------------
 const handleFileChange = (e, type) => {
  const file = e.target.files[0];
  if (type === "product") {
    setSelectedFile(file);
    setImageUrl("");
    setPreview(file ? URL.createObjectURL(file) : null);
  } else if (type === "event") {
    setEventImageFile(file);
    setEventImageUrl("");
    setEventPreview(file ? URL.createObjectURL(file) : null);
  } else if (type === "news") {
    setNewsImageFile(file);
    setNewsImageUrl("");
    setNewsPreview(file ? URL.createObjectURL(file) : null);
  }
};

const handleUrlChange = (e, type) => {
  const url = e.target.value;
  if (type === "product") {
    setImageUrl(url);
    setSelectedFile(null);
    setPreview(url);
  } else if (type === "event") {
    setEventImageUrl(url);
    setEventImageFile(null);
    setEventPreview(url);
  } else if (type === "news") {
    setNewsImageUrl(url);
    setNewsImageFile(null);
    setNewsPreview(url);
  }
};

  // ---------------- Product Upload ----------------
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price || !quantity) {
      alert("Name, description, price, and quantity are required!");
      return;
    }
    if (!selectedFile && !imageUrl) {
      alert("Please upload an image or provide an image URL!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("offer", offer || 0);
    formData.append("quantity", quantity);
    if (selectedFile) formData.append("imageFile", selectedFile);
    else if (imageUrl) formData.append("imageUrl", imageUrl);

    try {
      const res = await fetch("http://localhost:8080/api/admin/products/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      alert("Product uploaded successfully!");
      setName(""); setDescription(""); setPrice(""); setOffer(""); setQuantity("");
      setSelectedFile(null); setImageUrl(""); setPreview(null);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // ---------------- Podcast Upload ----------------
  const fetchPodcasts = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/podcasts");
      const data = await res.json();
      setPodcasts(data);
    } catch (err) {
      console.error("Failed to fetch podcasts", err);
    }
  };

  useEffect(() => { fetchPodcasts(); }, []);

  const handlePodcastUpload = async (e) => {
    e.preventDefault();
    if (!podcastTitle || !podcastDesc) {
      alert("Title and description are required!");
      return;
    }

    try {
      let res;
      if (videoFile) {
        const formData = new FormData();
        formData.append("title", podcastTitle);
        formData.append("description", podcastDesc);
        formData.append("file", videoFile);

        res = await fetch("http://localhost:8080/api/podcasts/upload", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
      } else if (youtubeUrl) {
        res = await fetch("http://localhost:8080/api/podcasts/youtube", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ title: podcastTitle, description: podcastDesc, youtubeUrl }),
        });
      }

      if (!res.ok) throw new Error("Podcast upload failed");
      alert("Podcast uploaded successfully!");
      setPodcastTitle(""); setPodcastDesc(""); setVideoFile(null); setYoutubeUrl("");
      fetchPodcasts();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  const handleDeletePodcast = async (id) => {
    if (!window.confirm("Are you sure you want to delete this podcast?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/podcasts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Delete failed");
      alert("Podcast deleted");
      fetchPodcasts();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  // ---------------- Event Upload ----------------
  const handleEventSubmit = async (e) => {
  e.preventDefault();
  if (!eventName || !eventDescription || !startTime || !endTime || !latitude || !longitude) {
    alert("Name, description, latitude, longitude, start and end time are required!");
    return;
  }
  if (!eventImageFile && !eventImageUrl) {
    alert("Please upload an image or provide an image URL!");
    return;
  }

  const formData = new FormData();
  formData.append("name", eventName);
  formData.append("description", eventDescription);
  formData.append("latitude", latitude);
  formData.append("longitude", longitude);
  formData.append("startTime", startTime);
  formData.append("endTime", endTime);
  if (eventImageFile) formData.append("imageFile", eventImageFile);
  else if (eventImageUrl) formData.append("imageUrl", eventImageUrl);

  try {
    const res = await fetch("http://localhost:8080/api/admin/events/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) throw new Error("Event upload failed");
    alert("Event uploaded successfully!");
    setEventName("");
    setEventDescription("");
    setStartTime("");
    setEndTime("");
    setLatitude("");
    setLongitude("");
    setEventImageFile(null);
    setEventImageUrl("");
    setEventPreview(null);
  } catch (err) {
    console.error(err);
    alert("Event upload failed");
  }
};

// ---------------- News Upload ----------------
const handleNewsSubmit = async (e) => {
  e.preventDefault();

  if (!newsTitle || !newsDescription) {
    alert("Title and description are required!");
    return;
  }

  if (!newsImageFile && !newsImageUrl) {
    alert("Please upload an image or provide an image URL!");
    return;
  }

  const formData = new FormData();
  formData.append("title", newsTitle);
  formData.append("description", newsDescription);
  if (newsImageFile) formData.append("imageFile", newsImageFile);
  else if (newsImageUrl) formData.append("imageUrl", newsImageUrl);

  try {
    const res = await fetch("http://localhost:8080/api/news/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    console.log("Response Status:", res.status);
    const resText = await res.text();
    console.log("Response Body:", resText);

    if (!res.ok) throw new Error("News upload failed");

    alert("News uploaded successfully!");
    setNewsTitle("");
    setNewsDescription("");
    setNewsImageFile(null);
    setNewsImageUrl("");
    setNewsPreview(null);
  } catch (err) {
    console.error(err);
    alert("Failed to upload news!");
  }
};

// ---------------- Fixture Management ----------------

// ✅ Base API URL
const baseUrl = "http://localhost:8080/api";

// ✅ State for Fixtures
const [fixtures, setFixtures] = useState([]);
const [matchId, setMatchId] = useState("");
const [matchDate, setMatchDate] = useState("");
const [stadium, setStadium] = useState("");
const [homeTeamName, setHomeTeamName] = useState("");
const [awayTeamName, setAwayTeamName] = useState("");
const [homeCountry, setHomeCountry] = useState("");
const [awayCountry, setAwayCountry] = useState("");
const [homeFoundedYear, setHomeFoundedYear] = useState("");
const [awayFoundedYear, setAwayFoundedYear] = useState("");
const [homeLogoFile, setHomeLogoFile] = useState(null);
const [awayLogoFile, setAwayLogoFile] = useState(null);
const [homeScore, setHomeScore] = useState("");
const [awayScore, setAwayScore] = useState("");
const [message, setMessage] = useState("");
const [isUpdating, setIsUpdating] = useState(false);

// ✅ State for Scorers

// 🏠 Home scorer inputs
const [homePlayerName, setHomePlayerName] = useState("");
const [homeGoalTime, setHomeGoalTime] = useState("");

// 🚩 Away scorer inputs
const [awayPlayerName, setAwayPlayerName] = useState("");
const [awayGoalTime, setAwayGoalTime] = useState("");


// ✅ Scorers handled separately (fetched per match)
const [scorers, setScorers] = useState({});
const [playerName, setPlayerName] = useState("");
const [goalTime, setGoalTime] = useState("");

// ✅ Fetch all fixtures on load
useEffect(() => {
  fetchFixtures();
}, []);

// ✅ Fetch Fixtures
const fetchFixtures = async () => {
  try {
    const res = await fetch(`${baseUrl}/matches`);
    const data = await res.json();
    setFixtures(data);
  } catch (error) {
    console.error("Error fetching fixtures:", error);
  }
};

// ✅ Upload Logo
const uploadLogo = async (file) => {
  if (!file) return null;

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch(`${baseUrl}/matches/upload/logo`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error("Logo upload failed");
    return data.url;
  } catch (err) {
    console.error("Error uploading logo:", err);
    alert("Logo upload failed!");
    return null;
  }
};

// ✅ Add Fixture (without scorers)
const handleAddFixture = async (e) => {
  e.preventDefault();
  try {
    const homeLogoUrl = homeLogoFile ? await uploadLogo(homeLogoFile) : null;
    const awayLogoUrl = awayLogoFile ? await uploadLogo(awayLogoFile) : null;

    const newMatch = {
      matchDate,
      stadium,
      homeScore: homeScore ? parseInt(homeScore) : null,
      awayScore: awayScore ? parseInt(awayScore) : null,
      homeTeam: {
        name: homeTeamName,
        logo: homeLogoUrl,
        country: homeCountry || "Unknown",
        foundedYear: homeFoundedYear ? parseInt(homeFoundedYear) : null,
      },
      awayTeam: {
        name: awayTeamName,
        logo: awayLogoUrl,
        country: awayCountry || "Unknown",
        foundedYear: awayFoundedYear ? parseInt(awayFoundedYear) : null,
      },
    };

    const res = await fetch(`${baseUrl}/matches`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newMatch),
    });

    if (res.ok) {
      setMessage("✅ Fixture added successfully!");
      resetForm();
      fetchFixtures();
    } else {
      const err = await res.text();
      setMessage(`❌ Failed to add fixture: ${err}`);
    }
  } catch (error) {
    console.error("Error adding fixture:", error);
    setMessage(`❌ Error adding fixture: ${error.message}`);
  }
};

// ✅ Update Fixture (no scorers inline)
const handleFixtureUpdate = async (e) => {
  e.preventDefault();

  if (!matchId) {
    setMessage("⚠️ Enter Match ID to update.");
    return;
  }

  try {
    const homeLogoUrl = homeLogoFile ? await uploadLogo(homeLogoFile) : undefined;
    const awayLogoUrl = awayLogoFile ? await uploadLogo(awayLogoFile) : undefined;

    const updatedMatch = {
      matchDate,
      stadium,
      homeScore: homeScore ? parseInt(homeScore, 10) : null,
      awayScore: awayScore ? parseInt(awayScore, 10) : null,
      homeTeam: {
        name: homeTeamName,
        logo: homeLogoUrl || undefined,
        country: homeCountry || "Unknown",
        foundedYear: homeFoundedYear ? parseInt(homeFoundedYear, 10) : null,
      },
      awayTeam: {
        name: awayTeamName,
        logo: awayLogoUrl || undefined,
        country: awayCountry || "Unknown",
        foundedYear: awayFoundedYear ? parseInt(awayFoundedYear, 10) : null,
      },
    };

    const res = await fetch(`${baseUrl}/matches/${matchId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedMatch),
    });

    if (res.ok) {
      setMessage("✅ Fixture updated successfully!");
      resetForm();
      fetchFixtures();
    } else {
      const errorText = await res.text();
      setMessage(`❌ Update failed: ${errorText}`);
    }
  } catch (error) {
    console.error("Error updating fixture:", error);
    setMessage("❌ Something went wrong while updating fixture.");
  }
};

// ✅ Scorer Management (handled separately)
const fetchScorers = async (matchId) => {
  try {
    const res = await fetch(`${baseUrl}/scorers/${matchId}`);
    if (!res.ok) return;
    const data = await res.json();
    setScorers((prev) => ({ ...prev, [matchId]: data }));
  } catch (err) {
    console.error("Error fetching scorers:", err);
  }
};

const handleAddScorer = async (teamType) => {
  if (!matchId) {
    setMessage("⚠️ Enter a valid Match ID first.");
    return;
  }

  const scorer = {
    playerName,
    goalTime,
    teamType,
  };

  try {
    const res = await fetch(`${baseUrl}/scorers/${matchId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(scorer),
    });

    if (res.ok) {
      setMessage(`✅ ${teamType === "HOME" ? "Home" : "Away"} scorer added successfully!`);
      setPlayerName("");
      setGoalTime("");
      fetchScorers(matchId); // Refresh scorers for that match
    } else {
      const errorText = await res.text();
      setMessage(`❌ Failed to add scorer: ${errorText}`);
    }
  } catch (err) {
    console.error("Error adding scorer:", err);
    setMessage("❌ Something went wrong while adding scorer.");
  }
};


const handleUpdateScorer = async (scorerId, updatedData, matchId) => {
  try {
    const res = await fetch(`${baseUrl}/scorers/${scorerId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });

    if (res.ok) {
      setMessage("✅ Scorer updated successfully!");
      fetchScorers(matchId);
    } else {
      setMessage("❌ Failed to update scorer.");
    }
  } catch (err) {
    console.error("Error updating scorer:", err);
    setMessage("❌ Something went wrong while updating scorer.");
  }
};

const handleDeleteScorer = async (id, matchId) => {
  if (!window.confirm("Delete this scorer?")) return;
  try {
    const res = await fetch(`${baseUrl}/scorers/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessage("🗑️ Scorer deleted successfully!");
      fetchScorers(matchId);
    }
  } catch (err) {
    console.error("Error deleting scorer:", err);
  }
};

// ✅ Delete Fixture
const handleDeleteFixture = async (id) => {
  if (!window.confirm("Are you sure you want to delete this fixture?")) return;

  try {
    const res = await fetch(`${baseUrl}/matches/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const text = await res.text();

    if (res.ok) {
      setMessage("🗑️ Fixture deleted successfully!");
      fetchFixtures();
    } else {
      setMessage(`❌ Failed to delete: ${text}`);
    }
  } catch (error) {
    console.error("Error deleting fixture:", error);
    setMessage("❌ Something went wrong while deleting fixture.");
  }
};

// ✅ Reset Form
const resetForm = () => {
  setMatchId("");
  setMatchDate("");
  setStadium("");
  setHomeTeamName("");
  setAwayTeamName("");
  setHomeCountry("");
  setAwayCountry("");
  setHomeFoundedYear("");
  setAwayFoundedYear("");
  setHomeLogoFile(null);
  setAwayLogoFile(null);
  setHomeScore("");
  setAwayScore("");
  setIsUpdating(false);
};

  return (
      <div className="admin-main">
    <div className="admin-container">
      {/* ---------------- Product Upload Section ---------------- */}
      <h2>Admin Product Upload</h2>
      <form onSubmit={handleProductSubmit}>
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        <label>Price</label>
        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
        <label>Offer</label>
        <input type="number" step="0.01" value={offer} onChange={(e) => setOffer(e.target.value)} />
        <label>Quantity</label>
        <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        <label>Image File</label>
        <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "product")} />
        <label>OR Image URL</label>
        <input type="text" placeholder="https://example.com/image.jpg" value={imageUrl} onChange={(e) => handleUrlChange(e, "product")} />
        {preview && <div className="preview-container"><p>Preview:</p><img src={preview} alt="Preview" style={{ width: "150px", height: "150px" }} /></div>}
        <button type="submit">Upload Product</button>
      </form>

      {/* ---------------- Podcast Upload Section ---------------- */}
      <h2>Admin Podcast Management</h2>
      <form onSubmit={handlePodcastUpload}>
        <label>Podcast Title</label>
        <input type="text" value={podcastTitle} onChange={(e) => setPodcastTitle(e.target.value)} />
        <label>Description</label>
        <textarea value={podcastDesc} onChange={(e) => setPodcastDesc(e.target.value)} />
        <label>Upload Video File</label>
        <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files[0])} />
        <label>OR YouTube Link</label>
        <input type="text" placeholder="https://youtube.com/..." value={youtubeUrl} onChange={(e) => setYoutubeUrl(e.target.value)} />
        <button type="submit">Upload Podcast</button>
      </form>

      <div className="podcast-list">
        <h3>Uploaded Podcasts</h3>
        {podcasts.map(p => (
          <div key={p.id} className="podcast-item">
            <strong>{p.title}</strong> - {p.description}
            <button onClick={() => handleDeletePodcast(p.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* ---------------- Event Upload Section ---------------- */}
      <h2>Admin Event Upload</h2>
     <form onSubmit={handleEventSubmit}>
  <label>Event Name</label>
  <input type="text" value={eventName} onChange={(e) => setEventName(e.target.value)} />

  <label>Description</label>
  <textarea value={eventDescription} onChange={(e) => setEventDescription(e.target.value)} />

  <label>Latitude</label>
  <input type="number" step="0.000001" value={latitude} onChange={(e) => setLatitude(e.target.value)} />

  <label>Longitude</label>
  <input type="number" step="0.000001" value={longitude} onChange={(e) => setLongitude(e.target.value)} />

  <label>Start Time</label>
  <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} />

  <label>End Time</label>
  <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} />

  <label>Image File</label>
  <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "event")} />

  <label>OR Image URL</label>
  <input type="text" placeholder="https://example.com/image.jpg" value={eventImageUrl} onChange={(e) => handleUrlChange(e, "event")} />

  {eventPreview && (
    <div className="preview-container">
      <p>Preview:</p>
      <img src={eventPreview} alt="Preview" style={{ width: "150px", height: "150px" }} />
    </div>
  )}
  <button type="submit">Upload Event</button>
</form>

{/* ---------------- News Upload Section ---------------- */}
<h2>Admin News Upload</h2>
<form onSubmit={handleNewsSubmit}>
  <label>News Title</label>
  <input
    type="text"
    value={newsTitle}
    onChange={(e) => setNewsTitle(e.target.value)}
  />

  <label>Description</label>
  <textarea
    value={newsDescription}
    onChange={(e) => setNewsDescription(e.target.value)}
  />

  <label>Published Date</label>
  <input
    type="date"
    value={newsPublishedDate}
    onChange={(e) => setNewsPublishedDate(e.target.value)}
  />

  <label>Image File</label>
  <input
    type="file"
    accept="image/*"
    onChange={(e) => handleFileChange(e, "news")}
  />

  <label>OR Image URL</label>
  <input
    type="text"
    placeholder="https://example.com/image.jpg"
    value={newsImageUrl}
    onChange={(e) => handleUrlChange(e, "news")}
  />

  {newsPreview && (
    <div className="preview-container">
      <p>Preview:</p>
      <img
        src={newsPreview}
        alt="News Preview"
        style={{ width: "150px", height: "150px" }}
      />
    </div>
  )}

  <button type="submit">Upload News</button>
</form>


    
    {/* ---------------- Fixture Management Section ---------------- */}
{/* ---------------- Fixture Management Section ---------------- */}
{/* ---------------- Fixture Management Section ---------------- */}
<h2>Admin Fixture Management</h2>

<form onSubmit={isUpdating ? handleFixtureUpdate : handleAddFixture}>
  {/* Match ID for updating */}
  {isUpdating && (
    <div>
      <label htmlFor="matchId">Match ID (for update)</label>
      <input
        id="matchId"
        type="text"
        value={matchId}
        onChange={(e) => setMatchId(e.target.value)}
        placeholder="Enter Match ID to update"
      />
    </div>
  )}

  {/* Match Date */}
  <div>
    <label htmlFor="matchDate">Match Date</label>
    <input
      id="matchDate"
      type="datetime-local"
      value={matchDate}
      onChange={(e) => setMatchDate(e.target.value)}
    />
  </div>

  {/* Stadium */}
  <div>
    <label htmlFor="stadium">Stadium</label>
    <input
      id="stadium"
      type="text"
      value={stadium}
      onChange={(e) => setStadium(e.target.value)}
      placeholder="Enter stadium name"
    />
  </div>

  {/* Teams */}
  <div className="team-inputs">
    {/* Home Team */}
    <div className="team-section">
      <h4>🏠 Home Team</h4>
      <input
        type="text"
        placeholder="Home team name"
        value={homeTeamName}
        onChange={(e) => setHomeTeamName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Home team country"
        value={homeCountry}
        onChange={(e) => setHomeCountry(e.target.value)}
      />
      <input
        type="number"
        placeholder="Founded year"
        value={homeFoundedYear}
        onChange={(e) => setHomeFoundedYear(e.target.value)}
      />
      <label>Upload Home Team Logo</label>
      <input type="file" onChange={(e) => setHomeLogoFile(e.target.files[0])} />
    </div>

    {/* Away Team */}
    <div className="team-section">
      <h4>🚩 Away Team</h4>
      <input
        type="text"
        placeholder="Away team name"
        value={awayTeamName}
        onChange={(e) => setAwayTeamName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Away team country"
        value={awayCountry}
        onChange={(e) => setAwayCountry(e.target.value)}
      />
      <input
        type="number"
        placeholder="Founded year"
        value={awayFoundedYear}
        onChange={(e) => setAwayFoundedYear(e.target.value)}
      />
      <label>Upload Away Team Logo</label>
      <input type="file" onChange={(e) => setAwayLogoFile(e.target.files[0])} />
    </div>
  </div>

  {/* ✅ Fixture submit (for add/update) */}
  <button type="submit">
    {isUpdating ? "Update Fixture" : "Add Fixture"}
  </button>
</form>

{/* Feedback Message */}
{message && <p className="message">{message}</p>}

<hr />

{/* ✅ Scorers Section */}
<div className="scorer-section">
  <h3>⚽ Manage Scorers</h3>

  <div>
    <label>Match ID</label>
    <input
      type="text"
      placeholder="Enter Match ID"
      value={matchId}
      onChange={(e) => setMatchId(e.target.value)}
    />
    <button type="button" onClick={() => fetchScorers(matchId)}>
      🔄 Load Scorers
    </button>
  </div>

  {/* Display Home Scorers */}
  <h4>🏠 Home Scorers</h4>
  {scorers[matchId]?.filter((s) => s.teamType === "HOME").length > 0 ? (
    scorers[matchId]
      .filter((s) => s.teamType === "HOME")
      .map((s, index) => (
        <div key={s.id || index} className="scorer-display">
          <input
            type="text"
            value={s.playerName}
            onChange={(e) =>
              handleUpdateScorer(s.id, { playerName: e.target.value }, matchId)
            }
          />
          <input
            type="number"
            value={s.goalTime}
            onChange={(e) =>
              handleUpdateScorer(s.id, { goalTime: e.target.value }, matchId)
            }
          />
          <button
            type="button"
            onClick={() => handleDeleteScorer(s.id, matchId)}
          >
            🗑️
          </button>
        </div>
      ))
  ) : (
    <p>No home scorers yet.</p>
  )}

  {/* Add New Home Scorer */}
  <div className="scorer-form">
    <input
      type="text"
      placeholder="Add home scorer"
      value={homePlayerName}
      onChange={(e) => setHomePlayerName(e.target.value)}
    />
    <input
      type="number"
      placeholder="Goal time"
      value={homeGoalTime}
      onChange={(e) => setHomeGoalTime(e.target.value)}
    />
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        handleAddScorer({
          teamType: "HOME",
          playerName: homePlayerName,
          goalTime: homeGoalTime,
        });
        setHomePlayerName("");
        setHomeGoalTime("");
      }}
    >
      ➕ Add Home Scorer
    </button>
  </div>

  {/* Display Away Scorers */}
  <h4>🚩 Away Scorers</h4>
  {scorers[matchId]?.filter((s) => s.teamType === "AWAY").length > 0 ? (
    scorers[matchId]
      .filter((s) => s.teamType === "AWAY")
      .map((s, index) => (
        <div key={s.id || index} className="scorer-display">
          <input
            type="text"
            value={s.playerName}
            onChange={(e) =>
              handleUpdateScorer(s.id, { playerName: e.target.value }, matchId)
            }
          />
          <input
            type="number"
            value={s.goalTime}
            onChange={(e) =>
              handleUpdateScorer(s.id, { goalTime: e.target.value }, matchId)
            }
          />
          <button
            type="button"
            onClick={() => handleDeleteScorer(s.id, matchId)}
          >
            🗑️
          </button>
        </div>
      ))
  ) : (
    <p>No away scorers yet.</p>
  )}

  {/* Add New Away Scorer */}
  <div className="scorer-form">
    <input
      type="text"
      placeholder="Add away scorer"
      value={awayPlayerName}
      onChange={(e) => setAwayPlayerName(e.target.value)}
    />
    <input
      type="number"
      placeholder="Goal time"
      value={awayGoalTime}
      onChange={(e) => setAwayGoalTime(e.target.value)}
    />
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        handleAddScorer({
          teamType: "AWAY",
          playerName: awayPlayerName,
          goalTime: awayGoalTime,
        });
        setAwayPlayerName("");
        setAwayGoalTime("");
      }}
    >
      ➕ Add Away Scorer
    </button>
  </div>
</div>





</div>
</div>
  );
};

export default Admin;
