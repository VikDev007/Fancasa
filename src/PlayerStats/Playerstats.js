import React, { useState } from "react";
import "./Playerstats.css";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const PlayerStats = () => {
  const [search, setSearch] = useState("");
  const [players, setPlayers] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [noResults, setNoResults] = useState(false);

  const fetchPlayers = async (query) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/stats/search?name=${encodeURIComponent(query)}`
      );

      if (!response.ok) throw new Error("Failed to fetch players");

      const data = await response.json();
      setPlayers(data);
      setNoResults(data.length === 0);
    } catch (error) {
      console.error("Error fetching players:", error);
      setPlayers([]);
      setNoResults(true);
    }
  };

  const handleSearch = () => {
    const trimmedQuery = search.trim();
    if (trimmedQuery) fetchPlayers(trimmedQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // Convert player stats into chart-friendly data
  const chartData = selectedPlayer
    ? [
        { name: "Goals/Game", value: selectedPlayer.goalsPerGame },
        { name: "Assists", value: selectedPlayer.assists },
        { name: "Hat-tricks", value: selectedPlayer.hatTricks },
        { name: "National Goals", value: selectedPlayer.goalsWithNationalTeam },
        { name: "Trophies", value: selectedPlayer.trophiesWon },
      ]
    : [];

  // Pie colors
  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00c49f"];

  return (
    <div className="player-stats-container">
      <h1 className="player-stats-title">Player Stats</h1>

      {/* Search Input + Button */}
      <div className="player-search-box">
        <input
          type="text"
          placeholder="Search player by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={handleKeyPress}
          className="player-search-input"
        />
        <button onClick={handleSearch} className="player-search-button">
          🔍 Search
        </button>
      </div>

      {/* Search Results Dropdown */}
      {players.length > 0 && (
        <div className="player-dropdown">
          {players.map((player) => (
            <div
              key={player.id}
              className="player-dropdown-item"
              onClick={() => {
                setSelectedPlayer(player);
                setSearch(player.nameOfThePlayer); // Autofill input
                setPlayers([]); // Hide dropdown
                setNoResults(false);
              }}
            >
              {player.nameOfThePlayer}
            </div>
          ))}
        </div>
      )}

      {noResults && search.trim() && (
        <p className="no-results">No players found for "{search}"</p>
      )}

      {/* Player Card + Pie Chart */}
      {selectedPlayer && (
        <div className="player-card">
          <img
            src={selectedPlayer.imageUrl}
            alt={selectedPlayer.nameOfThePlayer}
            className="player-image"
          />
          <div className="player-details">
            <h2>{selectedPlayer.nameOfThePlayer}</h2>
            <p>
              <strong>Goals per Game:</strong> {selectedPlayer.goalsPerGame}
            </p>
            <p>
              <strong>Assists:</strong> {selectedPlayer.assists}
            </p>
            <p>
              <strong>Hat-tricks:</strong> {selectedPlayer.hatTricks}
            </p>
            <p>
              <strong>National Team Goals:</strong>{" "}
              {selectedPlayer.goalsWithNationalTeam}
            </p>
            <p>
              <strong>Trophies Won:</strong> {selectedPlayer.trophiesWon}
            </p>
          </div>

          {/* Pie Chart */}
          <div className="player-chart">
            <h3>🥧 Stats Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayerStats;
