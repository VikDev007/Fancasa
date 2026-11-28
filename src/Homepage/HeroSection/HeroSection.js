import React, { useEffect, useState } from "react";
import FootballMatchModel from "../FootballMatchModel/FootballMatchModel";
import "./HeroSection.css";
import { parseISO, isValid, format } from "date-fns";

const HeroSection = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const baseUrl = "http://localhost:8080"; // ✅ backend root URL

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await fetch(`${baseUrl}/api/matches`);
        if (!response.ok) throw new Error(`Failed to fetch matches: ${response.status}`);

        // ✅ Try parsing JSON safely
        const data = await response.json();

        // ✅ Handle both array or nested JSON responses
        const matchList = Array.isArray(data)
          ? data
          : data.matches || data.content || [];

        // ✅ Convert to model only if valid
        const matchObjs = matchList.map((m) => FootballMatchModel.fromJson(m));
        setMatches(matchObjs);
      } catch (error) {
        console.error("Error fetching matches:", error);
        setMessage("❌ Could not load match data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) return <p>Loading football matches...</p>;
  if (!matches.length)
    return <p>{message || "⚽ No matches found at the moment."}</p>;

  return (
    <section className="hero-section">
      <h1 className="hero-title">⚽ Live & Upcoming Matches</h1>

      <div className="matches-grid">
        {matches.map((match) => {
          // ✅ Safe Date Parsing
          let formattedDate = "TBD";
          if (match.matchDate) {
            try {
              const parsed = parseISO(match.matchDate);
              formattedDate = isValid(parsed)
                ? format(parsed, "PPP")
                : "Invalid Date";
            } catch {
              formattedDate = "Unknown Date";
            }
          }

          // ✅ Safe image URLs
          const getLogo = (teamLogo, defaultLogo) => {
            if (!teamLogo) return defaultLogo;
            if (teamLogo.startsWith("http")) return teamLogo;
            return `${baseUrl}${
              teamLogo.startsWith("/") ? "" : "/"
            }${teamLogo}`;
          };

          const homeLogo = getLogo(match.homeTeam?.logo, "/default-home-logo.png");
          const awayLogo = getLogo(match.awayTeam?.logo, "/default-away-logo.png");

          const homeName = match.homeTeam?.name || "Unknown Team";
          const awayName = match.awayTeam?.name || "Unknown Team";

          // ✅ Handle scorers safely
          const scorers = Array.isArray(match.scorers) ? match.scorers : [];
          const homeScorers = scorers.filter((s) => s.teamType === "HOME");
          const awayScorers = scorers.filter((s) => s.teamType === "AWAY");

          return (
            <div key={match.id} className="match-card">
              {/* Team Lineup */}
              <div className="team-lineup">
                <img
                  src={homeLogo}
                  alt={homeName}
                  className="team-logo"
                  onError={(e) => (e.target.src = "/default-home-logo.png")}
                />
                <span className="team-name">{homeName}</span>
                <span className="team-score">{match.homeScore ?? "-"}</span>

                <span className="vs">vs</span>

                <span className="team-score">{match.awayScore ?? "-"}</span>
                <span className="team-name">{awayName}</span>
                <img
                  src={awayLogo}
                  alt={awayName}
                  className="team-logo"
                  onError={(e) => (e.target.src = "/default-away-logo.png")}
                />
              </div>

              {/* Scorers Section */}
              <div className="scorers-section">
                <div className="home-scorers">
                  {homeScorers.length > 0 ? (
                    homeScorers.map((s, i) => (
                      <p key={i} className="scorer">
                        ⚽ {s.name || s.playerName} ({s.time || s.minute}’)
                      </p>
                    ))
                  ) : (
                    <p className="no-scorer">No home goals</p>
                  )}
                </div>

                <div className="away-scorers">
                  {awayScorers.length > 0 ? (
                    awayScorers.map((s, i) => (
                      <p key={i} className="scorer">
                        ⚽ {s.name || s.playerName} ({s.time || s.minute}’)
                      </p>
                    ))
                  ) : (
                    <p className="no-scorer">No away goals</p>
                  )}
                </div>
              </div>

              {/* Match Info */}
              <div className="match-info">
                <p className="match-date">📅 {formattedDate}</p>
                <p className="match-stadium">
                  🏟 {match.stadium || "Unknown Stadium"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HeroSection;
